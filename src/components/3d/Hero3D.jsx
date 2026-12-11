import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function TechSphere({ isDark = true }) {
  const sphereRef = useRef();
  const ringRef = useRef();

  // Normalized RGB floats for smooth theme color transitions without extra Three.js imports
  // Dark: #6c63ff (108, 99, 255), Light: #9366F9 (147, 102, 249)
  const sphereRgb = useRef(isDark ? [108 / 255, 99 / 255, 255 / 255] : [147 / 255, 102 / 255, 249 / 255]);
  // Dark: #8b5cf6 (139, 92, 246), Light: #E02A85 (224, 42, 133)
  const ringRgb = useRef(isDark ? [139 / 255, 92 / 255, 246 / 255] : [224 / 255, 42 / 255, 133 / 255]);

  const roughnessRef = useRef(isDark ? 0.25 : 0.2);
  const metalnessRef = useRef(isDark ? 0.7 : 0.45);
  const ringOpacityRef = useRef(isDark ? 0.75 : 0.9);

  useFrame((state, delta) => {
    if (!sphereRef.current || !ringRef.current) return;

    // Subtle pointer response with smooth spring/lerp damping
    const targetX = state.pointer.y * 0.18;
    const targetY = state.pointer.x * 0.18;
    sphereRef.current.rotation.x += (targetX - sphereRef.current.rotation.x) * 0.08;
    sphereRef.current.rotation.y += (targetY - sphereRef.current.rotation.y) * 0.08;

    // Independent smooth ring rotation
    ringRef.current.rotation.z += 0.0025;

    // Smooth ~850ms theme transition lerp
    const lerpFactor = Math.min(1, (delta || 0.016) * 4.2);

    const targetSphereRgb = isDark ? [108 / 255, 99 / 255, 255 / 255] : [147 / 255, 102 / 255, 249 / 255];
    const targetRingRgb = isDark ? [139 / 255, 92 / 255, 246 / 255] : [224 / 255, 42 / 255, 133 / 255];
    const targetRoughness = isDark ? 0.25 : 0.2;
    const targetMetalness = isDark ? 0.7 : 0.45;
    const targetRingOpacity = isDark ? 0.75 : 0.9;

    sphereRgb.current[0] += (targetSphereRgb[0] - sphereRgb.current[0]) * lerpFactor;
    sphereRgb.current[1] += (targetSphereRgb[1] - sphereRgb.current[1]) * lerpFactor;
    sphereRgb.current[2] += (targetSphereRgb[2] - sphereRgb.current[2]) * lerpFactor;

    ringRgb.current[0] += (targetRingRgb[0] - ringRgb.current[0]) * lerpFactor;
    ringRgb.current[1] += (targetRingRgb[1] - ringRgb.current[1]) * lerpFactor;
    ringRgb.current[2] += (targetRingRgb[2] - ringRgb.current[2]) * lerpFactor;

    roughnessRef.current += (targetRoughness - roughnessRef.current) * lerpFactor;
    metalnessRef.current += (targetMetalness - metalnessRef.current) * lerpFactor;
    ringOpacityRef.current += (targetRingOpacity - ringOpacityRef.current) * lerpFactor;

    if (sphereRef.current.material) {
      sphereRef.current.material.color.setRGB(sphereRgb.current[0], sphereRgb.current[1], sphereRgb.current[2]);
      sphereRef.current.material.roughness = roughnessRef.current;
      sphereRef.current.material.metalness = metalnessRef.current;
    }

    if (ringRef.current.material) {
      ringRef.current.material.color.setRGB(ringRgb.current[0], ringRgb.current[1], ringRgb.current[2]);
      ringRef.current.material.opacity = ringOpacityRef.current;
    }
  });

  return (
    <group>
      {/* Central Tech Core */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          roughness={roughnessRef.current}
          metalness={metalnessRef.current}
        />
      </mesh>

      {/* Orbiting Tech Ring */}
      <mesh
        ref={ringRef}
        rotation={[Math.PI / 2.5, 0.3, 0]}
      >
        <torusGeometry args={[1.55, 0.025, 16, 100]} />
        <meshBasicMaterial
          transparent
          opacity={ringOpacityRef.current}
        />
      </mesh>
    </group>
  );
}

function SceneLights({ isDark = true }) {
  const ambientRef = useRef();
  const keyLightRef = useRef();
  const fillLightRef = useRef();
  // Fill light: dark #8b5cf6 (139, 92, 246), light #4C5BF0 (76, 91, 240)
  const fillRgb = useRef(isDark ? [139 / 255, 92 / 255, 246 / 255] : [76 / 255, 91 / 255, 240 / 255]);

  useFrame((_, delta) => {
    const lerpFactor = Math.min(1, (delta || 0.016) * 4.2);
    const targetAmbient = isDark ? 0.6 : 0.95;
    const targetKey = isDark ? 1.8 : 2.4;
    const targetFill = isDark ? 0.6 : 0.85;
    const targetFillRgb = isDark ? [139 / 255, 92 / 255, 246 / 255] : [76 / 255, 91 / 255, 240 / 255];

    if (ambientRef.current) {
      ambientRef.current.intensity += (targetAmbient - ambientRef.current.intensity) * lerpFactor;
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity += (targetKey - keyLightRef.current.intensity) * lerpFactor;
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity += (targetFill - fillLightRef.current.intensity) * lerpFactor;
      fillRgb.current[0] += (targetFillRgb[0] - fillRgb.current[0]) * lerpFactor;
      fillRgb.current[1] += (targetFillRgb[1] - fillRgb.current[1]) * lerpFactor;
      fillRgb.current[2] += (targetFillRgb[2] - fillRgb.current[2]) * lerpFactor;
      fillLightRef.current.color.setRGB(fillRgb.current[0], fillRgb.current[1], fillRgb.current[2]);
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={isDark ? 0.6 : 0.95} />
      <directionalLight 
        ref={keyLightRef}
        position={[4.5, 5.5, 4.5]} 
        intensity={isDark ? 1.8 : 2.4} 
        color="#ffffff"
      />
      <pointLight 
        ref={fillLightRef}
        position={[-3, -2, 2.5]} 
        intensity={isDark ? 0.6 : 0.85} 
      />
    </>
  );
}

function FallbackGraphic() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-solid)] to-[var(--accent-hover)] shadow-xl">
        <div className="absolute inset-0 rounded-full border border-white/20" />
        <div className="h-44 w-44 rounded-full border-2 border-dashed border-[var(--accent)] animate-[spin_20s_linear_infinite]" />
      </div>
    </div>
  );
}

export default function Hero3D() {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check WebGL availability
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }

    // Check reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const motionListener = (e) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", motionListener);

    // Track dark mode class on html/body live
    const updateTheme = () => {
      setIsDark(!document.documentElement.classList.contains("light-theme"));
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

    // Pause rendering when off screen
    const io = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      io.observe(containerRef.current);
    }

    return () => {
      motionQuery.removeEventListener("change", motionListener);
      observer.disconnect();
      io.disconnect();
    };
  }, []);

  if (!hasWebGL || prefersReducedMotion) {
    return (
      <div ref={containerRef} className="w-full h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center">
        <FallbackGraphic />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="w-full h-[320px] sm:h-[380px] lg:h-[420px] relative select-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 48 }}
        dpr={[1, 2]}
        frameloop={isInView ? "always" : "never"}
        gl={{ powerPreference: "high-performance", antialias: true }}
      >
        {/* Animated scene lights smoothly lerping over 400ms */}
        <SceneLights isDark={isDark} />

        {/* Gentle controlled float */}
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.3}>
          <TechSphere isDark={isDark} />
        </Float>
      </Canvas>

      {/* Grounding Contact Shadow Under Sphere with smooth 400ms transition */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 h-8 rounded-[100%] pointer-events-none"
        style={{ 
          background: isDark 
            ? 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.22) 0%, transparent 70%)' 
            : 'radial-gradient(ellipse at center, rgba(109, 47, 234, 0.25) 0%, transparent 70%)',
          transition: 'background 850ms ease, opacity 850ms ease'
        }} 
        aria-hidden="true" 
      />
    </div>
  );
}
