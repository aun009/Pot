"use client";

import { useEffect, useRef, useState } from "react";

interface ImageRevealProps {
  baseSrc: string;
  revealSrc: string;
  brushSize?: number;
  fadeSpeed?: number;
  alt?: string;
  className?: string;
}

type LoadedTexture = {
  texture: WebGLTexture;
  width: number;
  height: number;
};

type FramebufferTarget = {
  fbo: WebGLFramebuffer;
  texture: WebGLTexture;
  width: number;
  height: number;
};

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const PAINT_SHADER = `
  precision mediump float;

  varying vec2 v_uv;
  uniform sampler2D u_previousMask;
  uniform vec2 u_mousePos;
  uniform float u_brushRadius;
  uniform float u_painting;
  uniform float u_fadeSpeed;
  uniform float u_canvasAspect;

  void main() {
    float previous = texture2D(u_previousMask, v_uv).r;
    vec2 delta = v_uv - u_mousePos;
    delta.y /= max(u_canvasAspect, 0.0001);

    float dist = length(delta);
    float brush = smoothstep(u_brushRadius, u_brushRadius * 0.3, dist) * u_painting;
    float faded = max(previous - (u_fadeSpeed * (1.0 - u_painting)), 0.0);
    float mask = max(faded, brush);

    gl_FragColor = vec4(mask, mask, mask, 1.0);
  }
`;

const COMPOSITE_SHADER = `
  precision mediump float;

  varying vec2 v_uv;
  uniform sampler2D u_baseTexture;
  uniform sampler2D u_revealTexture;
  uniform sampler2D u_maskTexture;
  uniform float u_canvasAspect;
  uniform float u_baseAspect;
  uniform float u_revealAspect;

  vec2 coverUv(vec2 uv, float canvasAspect, float imageAspect) {
    vec2 centered = uv - 0.5;
    vec2 scale = vec2(1.0);

    if (canvasAspect > imageAspect) {
      scale.y = imageAspect / canvasAspect;
    } else {
      scale.x = canvasAspect / imageAspect;
    }

    return centered * scale + 0.5;
  }

  void main() {
    vec2 baseUv = coverUv(v_uv, u_canvasAspect, u_baseAspect);
    vec2 revealUv = coverUv(v_uv, u_canvasAspect, u_revealAspect);
    vec4 baseColor = texture2D(u_baseTexture, baseUv);
    vec4 revealColor = texture2D(u_revealTexture, revealUv);
    float mask = texture2D(u_maskTexture, v_uv).r;

    gl_FragColor = mix(baseColor, revealColor, mask);
  }
`;

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);

  if (!shader) {
    throw new Error("Could not create WebGL shader.");
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) ?? "Unknown shader compile error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLProgram {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();

  if (!program) {
    throw new Error("Could not create WebGL program.");
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) ?? "Unknown WebGL program link error.";
    gl.deleteProgram(program);
    throw new Error(message);
  }

  return program;
}

function createTextureFromImage(
  gl: WebGLRenderingContext,
  src: string,
): Promise<LoadedTexture> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.src = src;

    image.onload = () => {
      const texture = gl.createTexture();

      if (!texture) {
        reject(new Error(`Could not create texture for ${src}.`));
        return;
      }

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

      resolve({
        texture,
        width: image.naturalWidth || image.width,
        height: image.naturalHeight || image.height,
      });
    };

    image.onerror = () => reject(new Error(`Could not load image: ${src}`));
  });
}

function createMaskTarget(
  gl: WebGLRenderingContext,
  width: number,
  height: number,
): FramebufferTarget {
  const texture = gl.createTexture();
  const fbo = gl.createFramebuffer();

  if (!texture || !fbo) {
    throw new Error("Could not create paint mask framebuffer.");
  }

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteTexture(texture);
    gl.deleteFramebuffer(fbo);
    throw new Error("Paint mask framebuffer is incomplete.");
  }

  gl.viewport(0, 0, width, height);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { fbo, texture, width, height };
}

function setQuadAttribute(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  buffer: WebGLBuffer,
) {
  const positionLocation = gl.getAttribLocation(program, "a_position");

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
}

export function ImageReveal({
  baseSrc,
  revealSrc,
  brushSize = 0.13,
  fadeSpeed = 0.006,
  alt = "Image reveal",
  className = "",
}: ImageRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let idleStart = performance.now();
    let canvasWidth = 1;
    let canvasHeight = 1;
    let maskTargets: [FramebufferTarget, FramebufferTarget] | null = null;
    let currentTarget = 0;

    const pointer = {
      x: -10,
      y: -10,
      painting: 0,
      lastInteraction: performance.now(),
      hasUserInteracted: false,
    };

    const paintProgram = createProgram(gl, VERTEX_SHADER, PAINT_SHADER);
    const compositeProgram = createProgram(gl, VERTEX_SHADER, COMPOSITE_SHADER);
    const quadBuffer = gl.createBuffer();

    if (!quadBuffer) {
      setStatus("error");
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
        1, -1,
        -1, 1,
        -1, 1,
        1, -1,
        1, 1,
      ]),
      gl.STATIC_DRAW,
    );

    const paintUniforms = {
      previousMask: gl.getUniformLocation(paintProgram, "u_previousMask"),
      mousePos: gl.getUniformLocation(paintProgram, "u_mousePos"),
      brushRadius: gl.getUniformLocation(paintProgram, "u_brushRadius"),
      painting: gl.getUniformLocation(paintProgram, "u_painting"),
      fadeSpeed: gl.getUniformLocation(paintProgram, "u_fadeSpeed"),
      canvasAspect: gl.getUniformLocation(paintProgram, "u_canvasAspect"),
    };

    const compositeUniforms = {
      baseTexture: gl.getUniformLocation(compositeProgram, "u_baseTexture"),
      revealTexture: gl.getUniformLocation(compositeProgram, "u_revealTexture"),
      maskTexture: gl.getUniformLocation(compositeProgram, "u_maskTexture"),
      canvasAspect: gl.getUniformLocation(compositeProgram, "u_canvasAspect"),
      baseAspect: gl.getUniformLocation(compositeProgram, "u_baseAspect"),
      revealAspect: gl.getUniformLocation(compositeProgram, "u_revealAspect"),
    };

    const disposeTargets = () => {
      if (!maskTargets) return;

      for (const target of maskTargets) {
        gl.deleteFramebuffer(target.fbo);
        gl.deleteTexture(target.texture);
      }

      maskTargets = null;
    };

    const allocateTargets = () => {
      disposeTargets();

      const maskWidth = Math.max(2, Math.floor(canvasWidth * 0.5));
      const maskHeight = Math.max(2, Math.floor(canvasHeight * 0.5));

      maskTargets = [
        createMaskTarget(gl, maskWidth, maskHeight),
        createMaskTarget(gl, maskWidth, maskHeight),
      ];
      currentTarget = 0;
    };

    const resizeCanvas = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.floor(rect.width * dpr));
      const nextHeight = Math.max(1, Math.floor(rect.height * dpr));

      if (nextWidth === canvasWidth && nextHeight === canvasHeight) return;

      canvasWidth = nextWidth;
      canvasHeight = nextHeight;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      allocateTargets();
    };

    const updatePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      pointer.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = 1 - (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.painting = 1;
      pointer.lastInteraction = performance.now();
      pointer.hasUserInteracted = true;
      idleStart = pointer.lastInteraction;
    };

    const stopPainting = () => {
      pointer.painting = 0;
      pointer.lastInteraction = performance.now();
      idleStart = pointer.lastInteraction;
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeObserver.observe(wrapper);
    resizeCanvas();

    canvas.addEventListener("pointerenter", updatePointer);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerdown", updatePointer);
    canvas.addEventListener("pointerup", stopPainting);
    canvas.addEventListener("pointercancel", stopPainting);
    canvas.addEventListener("pointerleave", stopPainting);

    Promise.all([
      createTextureFromImage(gl, baseSrc),
      createTextureFromImage(gl, revealSrc),
    ])
      .then(([baseTexture, revealTexture]) => {
        if (cancelled) {
          gl.deleteTexture(baseTexture.texture);
          gl.deleteTexture(revealTexture.texture);
          return;
        }

        const baseAspect = baseTexture.width / Math.max(baseTexture.height, 1);
        const revealAspect = revealTexture.width / Math.max(revealTexture.height, 1);

        const render = (now: number) => {
          if (cancelled || !maskTargets) return;

          const idleFor = now - pointer.lastInteraction;
          let paintX = pointer.x;
          let paintY = pointer.y;
          let painting = pointer.painting;

          if (pointer.painting === 0 && idleFor > 2000) {
            const cycleDuration = 4600;
            const strokeDuration = 1700;
            const cycleTime = (now - idleStart - 2000) % cycleDuration;

            if (cycleTime < strokeDuration) {
              const t = cycleTime / strokeDuration;

              paintX = 0.12 + t * 0.76;
              paintY = 0.5 + Math.sin(t * Math.PI * 4.0) * 0.18;
              painting = 1;
            }
          }

          const target = maskTargets[currentTarget];
          const previous = maskTargets[1 - currentTarget];
          const canvasAspect = canvasWidth / Math.max(canvasHeight, 1);

          gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
          gl.viewport(0, 0, target.width, target.height);
          gl.useProgram(paintProgram);
          setQuadAttribute(gl, paintProgram, quadBuffer);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, previous.texture);
          gl.uniform1i(paintUniforms.previousMask, 0);
          gl.uniform2f(paintUniforms.mousePos, paintX, paintY);
          gl.uniform1f(paintUniforms.brushRadius, brushSize);
          gl.uniform1f(paintUniforms.painting, painting);
          gl.uniform1f(paintUniforms.fadeSpeed, fadeSpeed);
          gl.uniform1f(paintUniforms.canvasAspect, canvasAspect);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, canvasWidth, canvasHeight);
          gl.useProgram(compositeProgram);
          setQuadAttribute(gl, compositeProgram, quadBuffer);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, baseTexture.texture);
          gl.uniform1i(compositeUniforms.baseTexture, 0);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, revealTexture.texture);
          gl.uniform1i(compositeUniforms.revealTexture, 1);
          gl.activeTexture(gl.TEXTURE2);
          gl.bindTexture(gl.TEXTURE_2D, target.texture);
          gl.uniform1i(compositeUniforms.maskTexture, 2);
          gl.uniform1f(compositeUniforms.canvasAspect, canvasAspect);
          gl.uniform1f(compositeUniforms.baseAspect, baseAspect);
          gl.uniform1f(compositeUniforms.revealAspect, revealAspect);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          currentTarget = 1 - currentTarget;
          rafId = requestAnimationFrame(render);
        };

        setStatus("ready");
        rafId = requestAnimationFrame(render);
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerenter", updatePointer);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerdown", updatePointer);
      canvas.removeEventListener("pointerup", stopPainting);
      canvas.removeEventListener("pointercancel", stopPainting);
      canvas.removeEventListener("pointerleave", stopPainting);
      disposeTargets();
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(paintProgram);
      gl.deleteProgram(compositeProgram);
    };
  }, [baseSrc, revealSrc, brushSize, fadeSpeed]);

  return (
    <div
      ref={wrapperRef}
      className={`relative h-full w-full overflow-hidden bg-[#1a110a] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        className="block h-full w-full touch-none"
      />
      {status !== "ready" && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1a110a] text-[10px] font-bold uppercase tracking-[0.28em] text-white/35">
          {status === "loading" ? "Loading" : "WebGL unavailable"}
        </div>
      )}
    </div>
  );
}
