import { useEffect, useRef, useState } from "react";

function CustomCursor() {
  const cursorRef = useRef(null);
  const pointer = useRef({ x: -100, y: -100 });
  const animationFrame = useRef(null);
  const activeTarget = useRef(null);
  const [isTextHovered, setIsTextHovered] = useState(false);

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointer.current = { x: event.clientX, y: event.clientY };

      const element = event.target instanceof Element
        ? event.target.closest("a, button, h1, h2, h3, h4, p, span")
        : null;

      if (element && element !== activeTarget.current) {
        activeTarget.current = element;
        setIsTextHovered(true);
      }

      if (!element && activeTarget.current) {
        activeTarget.current = null;
        setIsTextHovered(false);
      }

    };

    const handlePointerLeave = () => {
      activeTarget.current = null;
      setIsTextHovered(false);
    };

    const animateCursor = () => {
      const current = cursorRef.current;

      if (current) {
        current.style.left = `${pointer.current.x}px`;
        current.style.top = `${pointer.current.y}px`;
        current.style.opacity = "1";
      }

      animationFrame.current = requestAnimationFrame(animateCursor);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    animationFrame.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${isTextHovered ? "has-text" : ""}`}
      aria-hidden="true"
    />
  );
}

export default CustomCursor;