"use client";

import { useEffect, useState } from "react";

/**
 * CursorGlow component creates a subtle glow effect that follows the cursor
 * The glow appears in the background (z-index 5) behind content (z-index 10)
 * It fades out when hovering over interactive elements
 */
export function CursorGlow() {
  // Track mouse position
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  // Track if cursor is visible (hide when over interactive elements)
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Initialize position to center of viewport on mount
    if (typeof window !== "undefined") {
      setMousePosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });
    }

    // Update mouse position and visibility on move
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check what element the cursor is over
      const target = e.target as HTMLElement;
      
      // Only hide glow when over interactive elements (buttons, links, navigation)
      // The glow will naturally be behind content due to z-index layering
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") !== null ||
        target.closest("button") !== null ||
        target.closest("[role='button']") !== null ||
        target.closest("nav") !== null;

      // Hide glow only when over interactive elements
      // It will be visible in background areas and behind content sections
      setIsVisible(!isInteractive);
    };

    // Add event listener
    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[5] transition-opacity duration-300 ease-out"
      style={{
        opacity: isVisible ? 1 : 0,
      }}
    >
      {/* Glow effect that follows cursor */}
      {/* Using emerald/primary color to match the theme */}
      {/* Positioned at z-index 5, behind content at z-index 10 */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl transition-all duration-200 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
          // Visible emerald glow matching the primary color theme
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(16, 185, 129, 0.08) 50%, transparent 80%)",
        }}
      />
    </div>
  );
}

