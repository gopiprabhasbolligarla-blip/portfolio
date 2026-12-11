import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useMotionValue, animate } from 'framer-motion';
import { DURATION, EDGE, FLOW, DRIP, SMEAR_TAPS, WASH, RIM } from '../config/shaderConfig';

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uA, uB;
uniform vec2 uRes, uImgA, uImgB, uOrigin;
uniform float uProgress, uTime, uSeed;

vec2 coverUv(vec2 uv, vec2 img) {
  float rc = uRes.x / uRes.y, ri = img.x / img.y;
  vec2 s = rc > ri ? vec2(1.0, ri / rc) : vec2(rc / ri, 1.0);
  vec2 off = (1.0 - s) * vec2(0.5, 0.7);
  return uv * s + off;
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }

void main() {
  // Pure start & end states with zero tint, noise or blur
  if (uProgress <= 0.0001) {
    gl_FragColor = texture2D(uA, coverUv(vUv, uImgA));
    return;
  }
  if (uProgress >= 0.9999) {
    gl_FragColor = texture2D(uB, coverUv(vUv, uImgB));
    return;
  }

  vec2 uv = vUv;
  vec2 q = vec2(fbm(uv * 3.0 + uSeed + uTime * 0.05), fbm(uv * 3.0 + 5.2 + uSeed - uTime * 0.04));
  float n = fbm(uv * 2.5 + 1.7 * q + uSeed);
  float asp = uRes.x / uRes.y;
  float d = distance(uv * vec2(asp, 1.0), uOrigin * vec2(asp, 1.0));
  float field = mix(n, clamp(d * 0.9, 0.0, 1.0), 0.35);
  float p = uProgress * 1.5 - 0.25;
  float m = smoothstep(field - ${EDGE.toFixed(3)}, field + ${EDGE.toFixed(3)}, p);
  float band = 4.0 * m * (1.0 - m);
  vec2 flow = (q - 0.5) * ${FLOW.toFixed(3)} * band;
  flow.y -= band * ${DRIP.toFixed(3)} * fbm(vec2(uv.x * 8.0, uSeed));
  vec4 a = vec4(0.0), b = vec4(0.0);
  for (int i = 0; i < ${SMEAR_TAPS}; i++) {
    float t = float(i) / ${floatTapDiv(SMEAR_TAPS)};
    a += texture2D(uA, coverUv(uv + flow * t, uImgA));
    b += texture2D(uB, coverUv(uv - flow * t * 0.6, uImgB));
  }
  a /= ${floatVal(SMEAR_TAPS)}; b /= ${floatVal(SMEAR_TAPS)};
  vec3 col = mix(a.rgb, b.rgb, m);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum), ${WASH.toFixed(3)} * band);
  col += 0.06 * band;
  float rim = smoothstep(0.35, 0.5, m) * (1.0 - smoothstep(0.5, 0.65, m));
  col *= 1.0 - ${RIM.toFixed(3)} * rim;
  gl_FragColor = vec4(col, 1.0);
}
`;

function floatTapDiv(n) {
  return (n - 1).toFixed(1);
}
function floatVal(n) {
  return n.toFixed(1);
}

/**
 * PaintDissolvePortrait
 * 
 * WebGL paint-wash dissolve shader canvas that layers over the floating frame.
 * Renders on demand only during active transitions.
 */
export default function PaintDissolvePortrait({
  isTargetActive,
  interactionOrigin,
  primarySrc = '/profile.webp',
  secondarySrc = '/profile-hover.webp',
  onFallbackNeeded,
  prefersReducedMotion,
}) {
  const canvasRef = useRef(null);
  const glRef = useRef(null);
  const programRef = useRef(null);
  const uniformsRef = useRef({});
  const texturesRef = useRef({ a: null, b: null });
  const imgSizesRef = useRef({ a: [874, 874], b: [576, 1024] });

  const [webglReady, setWebglReady] = useState(false);

  const progressMotion = useMotionValue(0);
  const animControlsRef = useRef(null);
  const rafIdRef = useRef(null);
  const lastTimeRef = useRef(0);
  const timeAccRef = useRef(0);
  const seedRef = useRef(Math.random() * 100);
  const currentOriginRef = useRef([0.5, 0.5]);

  // Render a single WebGL frame
  const render = useCallback(() => {
    const gl = glRef.current;
    if (!gl || !programRef.current) return;

    gl.useProgram(programRef.current);

    const u = uniformsRef.current;
    const progress = progressMotion.get();

    gl.uniform1f(u.uProgress, progress);
    gl.uniform1f(u.uTime, timeAccRef.current);
    gl.uniform1f(u.uSeed, seedRef.current);
    gl.uniform2f(u.uOrigin, currentOriginRef.current[0], currentOriginRef.current[1]);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texturesRef.current.a);
    gl.uniform1i(u.uA, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texturesRef.current.b);
    gl.uniform1i(u.uB, 1);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }, [progressMotion]);

  // Animation frame loop - runs only while transition is active
  const startRafLoop = useCallback(() => {
    if (rafIdRef.current) return;
    lastTimeRef.current = performance.now();

    const loop = (now) => {
      rafIdRef.current = requestAnimationFrame(loop);
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      timeAccRef.current += Math.min(delta, 0.1);
      render();
    };

    rafIdRef.current = requestAnimationFrame(loop);
  }, [render]);

  const stopRafLoop = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  // Initialize WebGL context and shaders
  useEffect(() => {
    if (prefersReducedMotion) {
      onFallbackNeeded?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
      });
    } catch (e) {
      gl = null;
    }

    if (!gl) {
      if (import.meta.env.DEV) {
        console.warn('WebGL not supported for paint dissolve shader. Using opacity fallback.');
      }
      onFallbackNeeded?.();
      return;
    }

    glRef.current = gl;

    // Helper: compile shader
    function compileShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn('Shader compile error:', gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      onFallbackNeeded?.();
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(program));
      onFallbackNeeded?.();
      return;
    }

    programRef.current = program;
    gl.useProgram(program);

    // Quad geometry (2 triangles covering clip space)
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Cache uniform locations
    uniformsRef.current = {
      uA: gl.getUniformLocation(program, 'uA'),
      uB: gl.getUniformLocation(program, 'uB'),
      uRes: gl.getUniformLocation(program, 'uRes'),
      uImgA: gl.getUniformLocation(program, 'uImgA'),
      uImgB: gl.getUniformLocation(program, 'uImgB'),
      uOrigin: gl.getUniformLocation(program, 'uOrigin'),
      uProgress: gl.getUniformLocation(program, 'uProgress'),
      uTime: gl.getUniformLocation(program, 'uTime'),
      uSeed: gl.getUniformLocation(program, 'uSeed'),
    };

    // Load both textures
    let loaded = 0;
    const imgA = new Image();
    const imgB = new Image();

    function checkLoaded() {
      loaded++;
      if (loaded === 2) {
        if (!glRef.current) return;
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

        // Texture A
        const texA = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texA);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgA);
        texturesRef.current.a = texA;
        imgSizesRef.current.a = [imgA.naturalWidth || 874, imgA.naturalHeight || 874];

        // Texture B
        const texB = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texB);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgB);
        texturesRef.current.b = texB;
        imgSizesRef.current.b = [imgB.naturalWidth || 576, imgB.naturalHeight || 1024];

        gl.uniform2f(uniformsRef.current.uImgA, imgSizesRef.current.a[0], imgSizesRef.current.a[1]);
        gl.uniform2f(uniformsRef.current.uImgB, imgSizesRef.current.b[0], imgSizesRef.current.b[1]);

        setWebglReady(true);
        render();
      }
    }

    imgA.onload = checkLoaded;
    imgA.onerror = () => onFallbackNeeded?.();
    imgB.onload = checkLoaded;
    imgB.onerror = () => onFallbackNeeded?.();

    imgA.src = primarySrc;
    imgB.src = secondarySrc;

    // Handle Resize
    const resizeObserver = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniformsRef.current.uRes, canvas.width, canvas.height);
      render();
    });
    resizeObserver.observe(canvas);

    // Handle WebGL context lost & restored
    const handleContextLost = (e) => {
      e.preventDefault();
      stopRafLoop();
      setWebglReady(false);
      onFallbackNeeded?.();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    return () => {
      stopRafLoop();
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      if (gl) {
        if (texturesRef.current.a) gl.deleteTexture(texturesRef.current.a);
        if (texturesRef.current.b) gl.deleteTexture(texturesRef.current.b);
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (programRef.current) gl.deleteProgram(programRef.current);
      }
    };
  }, [primarySrc, secondarySrc, prefersReducedMotion, onFallbackNeeded, render, stopRafLoop]);

  // React to target state changes (hover / tap / keyboard)
  useEffect(() => {
    if (!webglReady || prefersReducedMotion) return;

    const target = isTargetActive ? 1 : 0;
    const currentProg = progressMotion.get();
    const remainingDist = Math.abs(target - currentProg);

    if (remainingDist < 0.001) return;

    // Record new random seed and origin for the new direction
    seedRef.current = Math.random() * 100.0;
    if (interactionOrigin && interactionOrigin.length === 2) {
      currentOriginRef.current = interactionOrigin;
    }

    if (animControlsRef.current) {
      animControlsRef.current.stop();
    }

    startRafLoop();

    animControlsRef.current = animate(progressMotion, target, {
      duration: DURATION * remainingDist,
      ease: [0.45, 0, 0.2, 1],
      onComplete: () => {
        stopRafLoop();
        render(); // render final clean frame
      },
    });

    return () => {
      if (animControlsRef.current) {
        animControlsRef.current.stop();
      }
    };
  }, [isTargetActive, interactionOrigin, webglReady, prefersReducedMotion, progressMotion, render, startRafLoop, stopRafLoop]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full block pointer-events-none transition-opacity duration-300 ${
        webglReady && !prefersReducedMotion ? 'opacity-100 z-20' : 'opacity-0 pointer-events-none'
      }`}
    />
  );
}
