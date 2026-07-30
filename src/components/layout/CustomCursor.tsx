import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isProjectHover, setIsProjectHover] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Track cursor position with requestAnimationFrame for smoothness
  const requestRef = useRef<number>(0);
  const cursorRef = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };

    const updatePosition = () => {
      setMousePosition({
        x: cursorRef.current.x,
        y: cursorRef.current.y
      });
      requestRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove);
    requestRef.current = requestAnimationFrame(updatePosition);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const isClickable = 
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.getAttribute('role') === 'button';
        
      const isProjectCard = 
        target.closest('[data-cursor="project"]') !== null;

      setIsHovering(isClickable);
      setIsProjectHover(isProjectCard);
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const [location] = useLocation();
  
  // Reset hover state on navigation
  useEffect(() => {
    setIsHovering(false);
    setIsProjectHover(false);
  }, [location]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-accent rounded-full pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 2,
          y: mousePosition.y - 2,
          scale: isProjectHover ? 0 : isHovering ? 0.5 : 1,
          opacity: isProjectHover ? 0 : 1
        }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99] flex items-center justify-center mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isProjectHover ? 2.5 : isHovering ? 1.5 : 1,
          backgroundColor: isProjectHover ? "hsl(var(--accent))" : "transparent",
          border: isProjectHover ? "none" : "1px solid hsl(var(--accent) / 0.5)"
        }}
        transition={{ 
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.1
        }}
      >
        {isProjectHover && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[6px] font-mono text-black font-bold tracking-wider pointer-events-none"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>
    </>
  );
}