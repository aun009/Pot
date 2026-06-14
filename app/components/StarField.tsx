"use client";

import React, { useEffect, useRef } from "react";

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) {
      console.warn("WebGL not supported for StarField.");
      return;
    }

    let isVisible = true;
    let animationFrameId: number;

    // Compile Program
    const vsSource = `
      attribute vec2 a_position;
      attribute float a_size;
      attribute float a_alpha;
      varying float v_alpha;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        gl_PointSize = a_size;
        v_alpha = a_alpha;
      }
    `;

    const fsSource = `
      precision mediump float;
      varying float v_alpha;
      void main() {
        float dist = length(gl_PointCoord - 0.5);
        float alpha = smoothstep(0.5, 0.0, dist) * v_alpha * 1.5;
        float glow  = smoothstep(0.5, 0.0, dist) * v_alpha * 0.4;
        gl_FragColor = vec4(1.0, 0.97, 0.9, alpha + glow);
      }
    `;

    function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader build error:", gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    const posLoc = gl.getAttribLocation(program, "a_position");
    const sizeLoc = gl.getAttribLocation(program, "a_size");
    const alphaLoc = gl.getAttribLocation(program, "a_alpha");

    // Initialize 300 stars (stratified grid, upper 60% of canvas)
    const starsCount = 300;
    const starsData: Array<{
      x: number;
      y: number;
      baseSize: number;
      speed: number;
      phase: number;
    }> = [];

    const cols = 25;
    const rows = 12; // 25 * 12 = 300 stars
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Stratified grid with randomized offset in 0..1 space
        const gridX = (c + 0.5) / cols; // 0 to 1
        const gridY = ((r + 0.5) / rows) * 0.6; // 0 to 0.6 (upper 60%)

        const offsetX = (Math.random() - 0.5) * (0.8 / cols);
        const offsetY = (Math.random() - 0.5) * (0.4 / rows);

        const x = gridX + offsetX;
        const y = gridY + offsetY;

        starsData.push({
          x,
          y,
          baseSize: Math.random() * 2.5 + 1.2,
          speed: 0.5 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // Shooting Star state in 0..1 coordinates
    interface TrailPoint {
      x: number;
      y: number;
      alpha: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      trail: TrailPoint[];
    }

    let activeShootingStar: ShootingStar | null = null;
    let timeToNextShootingStar = 1000 + Math.random() * 2000; // ms

    // WebGL Buffers
    const starBuffer = gl.createBuffer();
    const dynamicBuffer = gl.createBuffer();

    let lastTime = Date.now();

    function renderLoop() {
      if (!isVisible || !gl || !canvas) return;

      const now = Date.now();
      const dt = (now - lastTime) / 1000; // seconds
      lastTime = now;

      // Handle Shooting Star Spawning and physics
      timeToNextShootingStar -= dt * 1000;
      if (timeToNextShootingStar <= 0 && !activeShootingStar) {
        // Spawn a shooting star using exact math
        activeShootingStar = {
          x: 0.1 + Math.random() * 0.5,
          y: Math.random() * 0.25,            // starts in upper quarter of screen
          vx: Math.cos(Math.PI * 0.18) * 0.8, // travels diagonally down-right
          vy: Math.sin(Math.PI * 0.18) * 0.8,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.5,
          trail: [],
        };
        timeToNextShootingStar = 1500 + Math.random() * 2500; // 1.5 - 4s
      }

      // Update shooting star position & trail
      if (activeShootingStar) {
        activeShootingStar.x += activeShootingStar.vx * dt;
        activeShootingStar.y += activeShootingStar.vy * dt;
        activeShootingStar.life += dt;

        // Calculate headAlpha
        const headAlpha = Math.max(
          0.0,
          1.0 - activeShootingStar.life / activeShootingStar.maxLife
        );

        // Add head position to trail
        activeShootingStar.trail.unshift({
          x: activeShootingStar.x,
          y: activeShootingStar.y,
          alpha: headAlpha,
        });

        // Cap trail length
        if (activeShootingStar.trail.length > 40) {
          activeShootingStar.trail.pop();
        }

        // Decay alphas along trail
        for (let i = 1; i < activeShootingStar.trail.length; i++) {
          activeShootingStar.trail[i].alpha *= 0.88; // exponential fade
        }

        if (activeShootingStar.life >= activeShootingStar.maxLife) {
          // Allow trail to completely fade out
          if (activeShootingStar.trail.length > 0) {
            activeShootingStar.trail.pop();
          } else {
            activeShootingStar = null;
          }
        }
      }

      // Draw steps
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);

      // WebGL blend options - additive blending for glows
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

      // Interleaved float array for stars
      // Layout per vertex: position.x, position.y, size, alpha (4 floats = 16 bytes)
      const starBufferData = new Float32Array(starsCount * 4);
      const time = now / 1000;

      for (let i = 0; i < starsCount; i++) {
        const star = starsData[i];
        
        // Map 0..1 coordinate system to WebGL NDC [-1, 1]
        const glX = star.x * 2.0 - 1.0;
        const glY = 1.0 - star.y * 2.0;

        starBufferData[i * 4] = glX;
        starBufferData[i * 4 + 1] = glY;
        starBufferData[i * 4 + 2] = star.baseSize;

        // Twinkling twinkle calculations
        const twinkle =
          0.2 + 0.8 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
        starBufferData[i * 4 + 3] = twinkle;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, starBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, starBufferData, gl.DYNAMIC_DRAW);

      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);

      gl.enableVertexAttribArray(sizeLoc);
      gl.vertexAttribPointer(sizeLoc, 1, gl.FLOAT, false, 16, 8);

      gl.enableVertexAttribArray(alphaLoc);
      gl.vertexAttribPointer(alphaLoc, 1, gl.FLOAT, false, 16, 12);

      gl.drawArrays(gl.POINTS, 0, starsCount);

      // Draw Active Shooting Star Trail
      if (activeShootingStar && activeShootingStar.trail.length > 0) {
        const trailCount = activeShootingStar.trail.length;
        const trailBufferData = new Float32Array(trailCount * 4);

        for (let i = 0; i < trailCount; i++) {
          const pt = activeShootingStar.trail[i];
          const glX = pt.x * 2.0 - 1.0;
          const glY = 1.0 - pt.y * 2.0;

          trailBufferData[i * 4] = glX;
          trailBufferData[i * 4 + 1] = glY;
          // Shooting star size: head is larger, trail shrinks
          const size = Math.max(0.5, 3.5 * (1.0 - i / trailCount));
          trailBufferData[i * 4 + 2] = size;
          trailBufferData[i * 4 + 3] = pt.alpha;
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, dynamicBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, trailBufferData, gl.DYNAMIC_DRAW);

        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);

        gl.enableVertexAttribArray(sizeLoc);
        gl.vertexAttribPointer(sizeLoc, 1, gl.FLOAT, false, 16, 8);

        gl.enableVertexAttribArray(alphaLoc);
        gl.vertexAttribPointer(alphaLoc, 1, gl.FLOAT, false, 16, 12);

        gl.drawArrays(gl.POINTS, 0, trailCount);
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    }

    // Resize Observer for full-section sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Intersection Observer to pause drawing loop when off-screen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            lastTime = Date.now();
            requestAnimationFrame(renderLoop);
          } else {
            cancelAnimationFrame(animationFrameId);
          }
        }
      },
      { threshold: 0.05 }
    );

    intersectionObserver.observe(canvas);

    // Initial loop execution
    requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      // Clear GPU buffers & programs
      if (gl) {
        gl.deleteBuffer(starBuffer);
        gl.deleteBuffer(dynamicBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
