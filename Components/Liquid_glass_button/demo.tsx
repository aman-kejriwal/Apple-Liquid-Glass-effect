import { useState, useRef } from "react";
import LiquidGlass from "../ui/liquid-glass";

const GlassButtonDemo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [blur, setBlur] = useState(0.8);
  const [refract, setRefract] = useState(1.5);
  const [saturate, setSaturate] = useState(150);
  const [radius, setRadius] = useState(20);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6">
        <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={radius} padding="32px 48px">
          <div className="flex flex-col items-center gap-3">
            <span className="text-white text-lg font-semibold">Liquid Glass</span>
            <span className="text-white/50 text-sm">Forest Vibe</span>
          </div>
        </LiquidGlass>

        <div className="flex gap-3">
          <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={100} padding="12px 28px">
            <span className="text-white text-sm font-medium">Photos</span>
          </LiquidGlass>
          <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={100} padding="12px 28px">
            <span className="text-white text-sm font-medium">Videos</span>
          </LiquidGlass>
        </div>

        <LiquidGlass blurAmount={blur * 1.2} saturation={saturate} refraction={refract * 0.7} cornerRadius={16} padding="14px 24px">
          <span className="text-white/50 text-sm">Search anything...</span>
        </LiquidGlass>

        <div className="fixed top-4 left-4 z-20 p-4 rounded-2xl w-52"
          style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <h3 className="text-white/80 text-xs font-semibold mb-3">Glass Controls</h3>
          <div className="flex flex-col gap-2">
            {[
              { label: "Blur", value: blur, min: 0, max: 3, step: 0.1, set: setBlur },
              { label: "Refraction", value: refract, min: 0, max: 5, step: 0.1, set: setRefract },
              { label: "Saturation", value: saturate, min: 50, max: 300, step: 10, set: setSaturate },
              { label: "Roundness", value: radius, min: 4, max: 100, step: 2, set: setRadius },
            ].map(ctrl => (
              <div key={ctrl.label}>
                <div className="flex justify-between mb-1">
                  <label className="text-white/50 text-[10px]">{ctrl.label}</label>
                  <span className="text-white/70 text-[10px]">{typeof ctrl.value === 'number' ? ctrl.value.toFixed(1) : ctrl.value}</span>
                </div>
                <input type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step} value={ctrl.value}
                  onChange={e => ctrl.set(+e.target.value)}
                  className="w-full h-1 rounded appearance-none bg-white/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassButtonDemo;
