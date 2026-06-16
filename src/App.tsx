import { useState } from "react"
import LiquidGlass from "../Components/ui/liquid-glass"

function App() {
  const [blur, setBlur] = useState(0.0)
  const [refract, setRefract] = useState(0.2)
  const [saturate, setSaturate] = useState(150)
  const [radius, setRadius] = useState(100)

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Forest background */}
      <div className="absolute inset-0 z-0">
        <img
          // src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
          // src="https://wallpapercave.com/wp/wp6777919.jpg"
          src="https://wallpapercave.com/uwp/uwp5045968.jpeg"
          // src="https://wallpapercave.com/wp/wp7908642.jpg"
          alt=""
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Glass demo area */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6">

        {/* Main glass card */}
        <LiquidGlass
          blurAmount={blur}
          saturation={saturate}
          refraction={refract}
          cornerRadius={radius}
          padding="32px 48px"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <span className="text-white text-lg font-semibold">Liquid Glass</span>
            <span className="text-white/50 text-sm">Swipe through the forest</span>
          </div>
        </LiquidGlass>
        <LiquidGlass
          blurAmount={blur}
          saturation={saturate}
          refraction={refract}
          cornerRadius={radius}
          padding="32px 48px"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <span className="text-white text-lg font-semibold">Liquid Glass</span>
            <span className="text-white/50 text-sm">Swipe through the forest</span>
          </div>
        </LiquidGlass>

        {/* Pill buttons row */}
        <div className="flex gap-3">
          <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={100} padding="12px 28px">
            <span className="text-white text-sm font-medium">Photos</span>
          </LiquidGlass>
          <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={100} padding="12px 28px">
            <span className="text-white text-sm font-medium">Videos</span>
          </LiquidGlass>
          <LiquidGlass blurAmount={blur} saturation={saturate} refraction={refract} cornerRadius={100} padding="12px 28px">
            <span className="text-white text-sm font-medium">Music</span>
          </LiquidGlass>
        </div>

        {/* Search bar */}
        <LiquidGlass blurAmount={blur * 1.2} saturation={saturate} refraction={refract * 0.7} cornerRadius={16} padding="14px 24px">
          <div className="flex items-center gap-2 w-64">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="text-white/50 text-sm">Search anything...</span>
          </div>
        </LiquidGlass>

        {/* Controls */}
        <div
          className="fixed top-4 left-4 z-20 p-4 rounded-2xl w-52"
          style={{
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h3 className="text-white/80 text-xs font-semibold mb-3">Glass Controls</h3>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-white/50 text-[10px]">Blur</label>
                <span className="text-white/70 text-[10px]">{blur.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="3" step="0.1" value={blur} onChange={e => setBlur(+e.target.value)} className="w-full h-1 rounded appearance-none bg-white/20" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-white/50 text-[10px]">Refraction</label>
                <span className="text-white/70 text-[10px]">{refract.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="5" step="0.1" value={refract} onChange={e => setRefract(+e.target.value)} className="w-full h-1 rounded appearance-none bg-white/20" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-white/50 text-[10px]">Saturation</label>
                <span className="text-white/70 text-[10px]">{saturate}</span>
              </div>
              <input type="range" min="50" max="300" step="10" value={saturate} onChange={e => setSaturate(+e.target.value)} className="w-full h-1 rounded appearance-none bg-white/20" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-white/50 text-[10px]">Roundness</label>
                <span className="text-white/70 text-[10px]">{radius}</span>
              </div>
              <input type="range" min="4" max="100" step="2" value={radius} onChange={e => setRadius(+e.target.value)} className="w-full h-1 rounded appearance-none bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
