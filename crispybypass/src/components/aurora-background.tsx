"use client";

export default function AuroraBackground() {
  return (
    <div className="aurora-bg" aria-hidden>
      {/* Subtle grid */}
      <div className="grid-bg absolute inset-0 opacity-70" />
      {/* Monochrome light blobs */}
      <div
        className="aurora-blob"
        style={{
          width: "55vw",
          height: "55vw",
          top: "-12vw",
          left: "-12vw",
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.85 0 0), oklch(0.7 0 0) 55%, transparent 75%)",
          animationDelay: "0s",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: "48vw",
          height: "48vw",
          top: "-8vw",
          right: "-12vw",
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.78 0 0), oklch(0.6 0 0) 55%, transparent 75%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: "60vw",
          height: "60vw",
          bottom: "-25vw",
          left: "20vw",
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.82 0 0), oklch(0.65 0 0) 55%, transparent 75%)",
          animationDelay: "-14s",
        }}
      />
      {/* Top vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 55% at 50% 0%, transparent 40%, var(--background) 95%)",
        }}
      />
    </div>
  );
}
