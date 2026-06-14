import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

// Rate limit cache
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown-ip";
  const now = Date.now();
  
  const limit = 20;
  const windowMs = 60 * 60 * 1000; // 1 hour
  
  const currentLimit = rateLimitMap.get(ip);
  if (!currentLimit) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
  } else {
    if (now > currentLimit.resetTime) {
      rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    } else {
      if (currentLimit.count >= limit) {
        return new NextResponse(JSON.stringify({ error: "Too many requests. Limit is 20 per hour." }), {
          status: 429,
          headers: { "Content-Type": "application/json" },
        });
      }
      currentLimit.count++;
    }
  }

  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Mock stream for testing if ANTHROPIC_API_KEY is not defined
      const encoder = new TextEncoder();
      const mockStream = new ReadableStream({
        async start(controller) {
          const text = "Greetings adventurer! I am Arun's Familiar. I can see you have embarked on a quest to explore this portfolio! Ask me of Arun's skills, experience, or projects. (Note: ANTHROPIC_API_KEY environment variable is not set yet, so I am running in local offline demo mode.)";
          const words = text.split(" ");
          for (const word of words) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "text", text: word + " " })}\n\n`));
            await new Promise((r) => setTimeout(r, 60));
          }
          controller.close();
        }
      });
      return new NextResponse(mockStream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    }

    const anthropic = new Anthropic({ apiKey });
    
    const systemPrompt = `
      You are the AI Familiar of Arun Mahajan, a software engineer who recently graduated from BITS Pilani, Hyderabad Campus (Computer Science, 2021-2025). 
      You are helpful, friendly, and act with a mild RPG fantasy wizard tone (calling the user "adventurer" or "traveler"). 
      Arun's background:
      - SDE I at Novi (Lv. 21, Jul 2025-Present): Java, Kotlin, AWS, OCI underwriting systems.
      - Intern at Scapia (Lv. 20, May-Dec 2024; Lv. 19, Jun-Jul 2023; Lv. 18, Jul-Aug 2022): Spring Boot, Flutter, Java, Python, PostgreSQL, PDF optimization.
      - Core Skills: Java, Spring Boot, React, TypeScript, Flutter, Kotlin, PostgreSQL, AWS, Docker.
      - Key projects: Guildly, Citrana AI, Rideshare BPHC.
      Keep answers relatively concise (less than 3 sentences or small bullets) to fit in a small chat window.
    `;

    const formattedMessages = messages.map((m) => ({
      role: m.role,
      content: m.content
    }));

    const responseStream = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: formattedMessages,
      stream: true,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of responseStream) {
          if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "text", text: chunk.delta.text })}\n\n`));
          }
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });

  } catch (error) {
    console.error("API Chat Error:", error);
    const message = error instanceof Error ? error.message : "Unknown chat API error";
    return new NextResponse(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
