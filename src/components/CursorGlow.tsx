import { useEffect, useState } from "react";

type Point = { x: number; y: number };

export function CursorGlow() {
  const [position, setPosition] = useState<Point | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!position) return null;

  const size = 340;

  return (
    <div
      style={{
        position: "fixed",
        pointerEvents: "none",
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        zIndex: 9999,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: size,
          height: size,
          // squircle-like shape
          borderRadius: "40%",
          transform: `translate(${position.x - size / 2}px, ${
            position.y - size / 2
          }px)`,
          background:
            "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(129,140,248,0.2) 30%, transparent 80%)",
          filter: "blur(24px)",
          opacity: visible ? 0.7 : 0,
          transition: "opacity 0.25s ease-out, transform 0.05s linear",
          mixBlendMode: "soft-light",
        }}
      />
    </div>
  );
}


