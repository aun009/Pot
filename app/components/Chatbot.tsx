"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Feather, X, Send, Volume2, VolumeX, Mic, MicOff, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: unknown) => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type BrowserWindow = Window &
  typeof globalThis & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    webkitAudioContext?: typeof AudioContext;
  };

export function Chatbot({
  playBeep
}: {
  playBeep?: (freq?: number, type?: OscillatorType, duration?: number) => void;
} = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Greetings, traveler! I am Arun's Familiar. How may I assist you on your quest today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Voice controls
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Hard cap of 10 messages per session
  const [userMessageCount, setUserMessageCount] = useState(0);
  const MAX_USER_MESSAGES = 10;

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const speakBrowserFallback = useCallback((text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      // Remove any brackets/code/markdown syntax from output
      const cleanText = text.replace(/\[.*?\]/g, "").replace(/\(.*?\)/g, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  // Audio play for TTS
  const playTts = useCallback(async (text: string) => {
    if (!ttsEnabled) return;

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("TTS request failed");
      }

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const json = await response.json();
        if (json.fallback) {
          speakBrowserFallback(text);
          return;
        }
      }

      const arrayBuffer = await response.arrayBuffer();
      if (!audioContextRef.current) {
        const AudioContextConstructor =
          window.AudioContext || (window as BrowserWindow).webkitAudioContext;

        if (!AudioContextConstructor) {
          speakBrowserFallback(text);
          return;
        }

        audioContextRef.current = new AudioContextConstructor();
      }
      const ctx = audioContextRef.current;
      
      // Resume context if suspended (browser security policy)
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (err) {
      console.warn("TTS error, falling back to browser synthesis:", err);
      speakBrowserFallback(text);
    }
  }, [speakBrowserFallback, ttsEnabled]);

  const handleSendMessage = useCallback(async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;

    // Hard limit verification
    if (userMessageCount >= MAX_USER_MESSAGES) {
      setMessages(prev => [
        ...prev,
        { role: "user", content: query },
        { role: "assistant", content: "⚠️ You have reached the maximum allowed messages for this session. Please reload or contact Arun directly via Email/LinkedIn." }
      ]);
      setInputValue("");
      return;
    }

    if (playBeep) {
      playBeep(600, "sine", 0.05);
    }

    // Append user message
    const updatedMessages: Message[] = [...messages, { role: "user", content: query }];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);
    setUserMessageCount(prev => prev + 1);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages.map(m => ({ role: m.role, content: m.content })) }),
      });

      if (!response.ok) {
        throw new Error("Failed to cast chat spell");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error("No response reader found");

      // Set up placeholder for stream response
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);
      
      let assistantReply = "";
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === "text") {
                assistantReply += data.text;
                // Update stream message in place
                setMessages(prev => {
                  const copy = [...prev];
                  copy[copy.length - 1] = { role: "assistant", content: assistantReply };
                  return copy;
                });
              }
            } catch {
              // chunk json parse error, ignore and continue
            }
          }
        }
      }

      setIsLoading(false);
      // Play TTS once text completes
      if (assistantReply) {
        playTts(assistantReply);
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "🔮 A disturbance in the ether prevents me from responding. Please try again." }
      ]);
      setIsLoading(false);
    }
  }, [inputValue, isLoading, messages, playBeep, playTts, userMessageCount]);

  // Speech Recognition setup
  useEffect(() => {
    if (typeof window === "undefined") return;

    const browserWindow = window as BrowserWindow;
    const SpeechRecognition =
      browserWindow.SpeechRecognition || browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = "en-US";

    rec.onstart = () => {
      setIsListening(true);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (transcript.trim()) {
        setInputValue(transcript);
        handleSendMessage(transcript);
      }
    };

    rec.onerror = (error) => {
      console.error("Speech Recognition error:", error);
      setIsListening(false);
    };

    recognitionRef.current = rec;
  }, [handleSendMessage]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Try Google Chrome.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* Floating Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="w-[420px] max-w-[calc(100vw-2rem)] h-[580px] max-h-[calc(100vh-7rem)] overflow-hidden flex flex-col z-50 text-white rounded-2xl border border-amber-700/60 bg-[#140e0a]/95 shadow-[0_18px_60px_rgba(0,0,0,0.65),0_0_35px_rgba(255,130,54,0.12)] backdrop-blur-md"
          >
            {/* Header */}
            <div className="bg-[#21160d] border-b border-amber-900/60 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(255,184,0,0.8)]" />
                  <div className="absolute top-0 left-0 h-2.5 w-2.5 rounded-full bg-amber-400 animate-ping" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-black text-sm tracking-wide text-amber-100">Arun&apos;s Camp Chat</span>
                  <span className="text-[9px] text-amber-200/50 uppercase tracking-widest font-extrabold">Quest Level 22 Companion</span>
                </div>
              </div>

              {/* Utility button bar */}
              <div className="flex items-center gap-3">
                
                {/* Voice toggle */}
                <button
                  onClick={() => {
                    setTtsEnabled(!ttsEnabled);
                    if (typeof window !== "undefined") window.speechSynthesis.cancel();
                  }}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    ttsEnabled 
                      ? "border-amber-500 bg-amber-500/15 text-amber-300" 
                      : "border-amber-900/70 hover:border-amber-500/60 text-amber-100/50"
                  }`}
                  title={ttsEnabled ? "Mute Voice Companion" : "Enable Voice Companion (Read responses)"}
                >
                  {ttsEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                </button>

                {/* Close Button */}
                <button 
                  onClick={() => {
                    if (playBeep) playBeep(300, "sine", 0.08);
                    setIsOpen(false);
                  }}
                  className="p-1 rounded-lg hover:bg-white/5 text-amber-100/45 hover:text-amber-100 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat History Viewport */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 bg-[radial-gradient(circle_at_50%_100%,rgba(255,130,54,0.08),transparent_42%),#100b07]">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] ${
                    msg.role === "user" ? "self-end items-end" : "self-start items-start"
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-wider font-extrabold text-amber-100/30 mb-1">
                    {msg.role === "user" ? "Wanderer" : "Familiar"}
                  </span>
                  
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${
                      msg.role === "user"
                        ? "bg-[#ff8236]/12 border-[#ff8236]/35 text-orange-100 rounded-tr-sm"
                        : "bg-[#25180f] border-amber-900/45 text-amber-50/90 rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* 3 dots loading state */}
              {isLoading && messages[messages.length - 1]?.content === "" && (
                <div className="flex flex-col self-start items-start max-w-[80%]">
                  <span className="text-[8px] uppercase tracking-wider font-extrabold text-amber-100/30 mb-1">Familiar</span>
                  <div className="bg-[#25180f] border border-amber-900/45 p-3.5 rounded-2xl rounded-tl-sm flex gap-1.5 items-center justify-center min-w-[60px]">
                    <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                    <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Message Limit warning */}
            {userMessageCount >= MAX_USER_MESSAGES && (
              <div className="bg-red-500/10 border-t border-b border-red-500/20 px-5 py-2 flex items-center gap-2 text-[10px] text-red-400 font-semibold">
                <AlertCircle size={12} />
                Maximum message limit reached (10/10). Please contact Arun directly.
              </div>
            )}

            {/* Chat Input Field Bar */}
            <div className="p-4 bg-[#1a110a] border-t border-amber-900/60 flex items-center gap-3">
              {/* Mic button */}
              <button
                type="button"
                onClick={toggleListening}
                disabled={userMessageCount >= MAX_USER_MESSAGES}
                className={`p-2.5 rounded-xl border transition-all ${
                  isListening 
                    ? "border-red-500 bg-red-500/15 text-red-500 animate-pulse" 
                    : "border-amber-900/70 hover:border-amber-500/50 text-amber-100/45 hover:text-amber-100"
                }`}
                title={isListening ? "Stop listening" : "Talk via microphone"}
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>

              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                className="flex-1 flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  disabled={userMessageCount >= MAX_USER_MESSAGES}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={userMessageCount >= MAX_USER_MESSAGES ? "Message cap reached" : "Cast a message spell..."}
                  className="flex-1 bg-black/50 border border-amber-900/70 hover:border-amber-500/40 focus:border-[#ff8236]/70 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-amber-50 placeholder-amber-100/25 transition-all disabled:opacity-50"
                />
                
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading || userMessageCount >= MAX_USER_MESSAGES}
                  className="p-2.5 rounded-xl bg-[#ff8236] hover:bg-[#ff6b18] disabled:bg-neutral-800 disabled:text-neutral-500 text-white transition-colors flex items-center justify-center"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <button
        onClick={() => {
          if (playBeep) {
            playBeep(isOpen ? 300 : 500, "sine", 0.1);
          }
          setIsOpen(!isOpen);
        }}
        className="group relative h-14 w-14 rounded-2xl border-2 border-amber-600/80 text-[#ffb800] hover:border-amber-400 hover:scale-110 active:scale-95 transition-all shadow-[0_4px_16px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,184,0,0.15),0_0_20px_rgba(255,130,54,0.15)] flex items-center justify-center z-50 cursor-pointer"
        style={{
          background: "linear-gradient(145deg, #3A2A1A 0%, #2A1C10 50%, #1E140C 100%)",
        }}
        title="Consult Arun's Familiar"
      >
        <span
          className="absolute -inset-3 rounded-2xl blur-xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,130,54,0.35) 0%, rgba(255,184,0,0.15) 50%, transparent 70%)",
            animation: "chat-pulse 3s ease-in-out infinite",
          }}
        />
        <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-amber-700/60" />
        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-amber-700/60" />
        <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-amber-700/60" />
        <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-amber-700/60" />
        <Feather size={24} className="relative z-10 drop-shadow-[0_0_8px_rgba(255,184,0,0.6)] group-hover:drop-shadow-[0_0_12px_rgba(255,184,0,0.8)] transition-all" />
      </button>

    </div>
  );
}
