import { forwardRef, useId, useState } from "react"

/* ---------- Glass Refraction Filter ----------
 * Creates realistic optical glass effects using SVG filters:
 * 1. Radial displacement map - edges refract more than center
 * 2. feDisplacementMap - bends the background at edges
 * 3. Chromatic aberration - RGB channel splitting
 * 4. Fresnel rim lighting - bright edges
 * 5. Glass tinting - subtle color shift */

const GlassSVGFilter = forwardRef<SVGSVGElement, {
  id: string; w: number; h: number; refraction: number
}>(({ id, w, h, refraction }, ref) => (
  <svg ref={ref} width={w} height={h} style={{ position: "absolute", overflow: "visible" }}>
    <defs>
      <filter id={id} x="-80%" y="-80%" width="260%" height="260%" colorInterpolationFilters="sRGB">

        {/* 1. Create radial displacement map (white center → black edges) */}
        <feImage href="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g%22%20cx%3D%2250%25%22%20cy%3D%2250%25%22%20r%3D%2250%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23888%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23444%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23000%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
          x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="dMap" />

        {/* 2. Displace source (bends background toward center at edges) */}
        <feDisplacementMap in="SourceGraphic" in2="dMap"
          scale={refraction * 18} xChannelSelector="R" yChannelSelector="G"
          result="displaced" />

        {/* 3. Chromatic aberration - shift R and B in opposite directions */}
        <feColorMatrix in="displaced" type="matrix"
          values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rCh" />
        <feOffset in="rCh" dx={refraction * 2} dy={refraction * 0.5} result="rShift" />

        <feColorMatrix in="displaced" type="matrix"
          values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gCh" />

        <feColorMatrix in="displaced" type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bCh" />
        <feOffset in="bCh" dx={-refraction * 2} dy={-refraction * 0.5} result="bShift" />

        <feBlend in="rShift" in2="gCh" mode="screen" result="rg" />
        <feBlend in="rg" in2="bShift" mode="screen" result="chromatic" />

        {/* 4. Fresnel edge glow - brighter at edges */}
        <feGaussianBlur in="dMap" stdDeviation="3" result="dMapBlur" />
        <feComposite in="dMapBlur" in2="dMap" operator="xor" result="edgeMask" />
        <feColorMatrix in="edgeMask" type="matrix"
          values="1 0 0 0 1  0 1 0 0 1  0 0 1 0 1  0 0 0 4 -1" result="fresnel" />

        {/* 5. Composite fresnel glow on top */}
        <feBlend in="chromatic" in2="fresnel" mode="screen" result="withGlow" />

        {/* 6. Glass tint - subtle cool blue-green */}
        <feColorMatrix in="withGlow" type="matrix"
          values="0.92 0 0 0 0.03  0 0.95 0 0 0.05  0 0 1.08 0 0.08  0 0 0 0.95 0" />

      </filter>
    </defs>
  </svg>
))

GlassSVGFilter.displayName = "GlassSVGFilter"

/* ---------- Glass Container ---------- */
interface GlassContainerProps {
  children: React.ReactNode
  blurAmount: number
  saturation: number
  refraction: number
  cornerRadius: number
  padding: string
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

const GlassContainer = forwardRef<HTMLDivElement, GlassContainerProps>(({
  children, blurAmount, saturation, refraction, cornerRadius, padding,
  className = "", style, onClick,
}, ref) => {
  const filterId = useId()
  const isFirefox = navigator.userAgent.toLowerCase().includes("firefox")
  const [glassSize] = useState({ w: 270, h: 69 })

  const blurPx = Math.round(blurAmount * 40)
  const refractStrength = Math.round(refraction * 6)

  return (
    <div ref={ref} className={`relative ${className}`} style={style} onClick={onClick}>
      <GlassSVGFilter id={filterId} w={glassSize.w} h={glassSize.h} refraction={refractStrength} />

      <div style={{
        borderRadius: `${cornerRadius}px`,
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        padding,
        overflow: "hidden",
        isolation: "isolate",
        boxShadow: "0 4px 20px rgba(0,0,0,0.35), 0 1px 6px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}>
        {/* Backdrop blur + SVG refraction filter */}
        <span style={{
          position: "absolute", inset: 0,
          backdropFilter: `blur(${blurPx}px) saturate(${saturation}%)`,
          WebkitBackdropFilter: `blur(${blurPx}px) saturate(${saturation}%)`,
          filter: isFirefox ? undefined : `url(#${filterId})`,
          pointerEvents: "none",
        }} />

        {/* Glass body gradient for depth */}
        <span style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(175deg,
            rgba(255,255,255,0.10) 0%,
            rgba(255,255,255,0.03) 25%,
            rgba(200,230,255,0.06) 60%,
            rgba(200,230,255,0.14) 100%)`,
          pointerEvents: "none",
        }} />

        {/* Bright top edge */}
        <span style={{
          position: "absolute", top: "0", left: "4%", right: "4%", height: "1.5px",
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 25%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.5) 75%, transparent 100%)",
          pointerEvents: "none",
        }} />

        {/* Subtle side edges */}
        <span style={{
          position: "absolute", top: "8%", bottom: "8%", left: "0", width: "1px",
          background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.2), transparent)",
          pointerEvents: "none",
        }} />
        <span style={{
          position: "absolute", top: "8%", bottom: "8%", right: "0", width: "1px",
          background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.15), transparent)",
          pointerEvents: "none",
        }} />

        {/* Bottom edge */}
        <span style={{
          position: "absolute", bottom: "0", left: "6%", right: "6%", height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
          pointerEvents: "none",
        }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1, font: "500 20px/1 system-ui", textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>
          {children}
        </div>
      </div>
    </div>
  )
})

GlassContainer.displayName = "GlassContainer"

/* ---------- Main LiquidGlass Export ---------- */
interface LiquidGlassProps {
  children: React.ReactNode
  blurAmount?: number
  saturation?: number
  refraction?: number
  cornerRadius?: number
  padding?: string
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

export default function LiquidGlass({
  children, blurAmount = 0.8, saturation = 0, refraction = 1.5,
  cornerRadius = 0, padding = "24px 32px", className = "", style = {}, onClick,
}: LiquidGlassProps) {
  return (
    <GlassContainer
      blurAmount={blurAmount} saturation={saturation} refraction={refraction}
      cornerRadius={cornerRadius} padding={padding} className={className}
      style={style} onClick={onClick}
    >
      {children}
    </GlassContainer>
  )
}
