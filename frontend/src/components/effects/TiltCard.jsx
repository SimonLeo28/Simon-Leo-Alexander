import { useState, useRef } from 'react';

/**
 * Interactive 3D Tilt Card with dynamic cursor spotlight illumination
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  scale = 1.02,
  ...props
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;

    // Calculate 3D tilt: rotateX corresponds to vertical movement (inverted), rotateY to horizontal
    const rotateX = -((percentY - 50) / 50) * maxTilt;
    const rotateY = ((percentX - 50) / 50) * maxTilt;

    setCoords({ x: percentX, y: percentY });
    setTilt({ rotateX, rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
    setCoords({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      className={`relative transition-all duration-300 ${className}`}
      {...props}
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full relative rounded-2xl overflow-hidden"
      >
        {/* Dynamic Cursor Spotlight Overlay */}
        {glare && (
          <div
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 0.35 : 0,
              background: `radial-gradient(450px circle at ${coords.x}% ${coords.y}%, rgba(0, 242, 254, 0.22), rgba(147, 51, 234, 0.12), transparent 60%)`,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-0 h-full w-full">{children}</div>
      </div>
    </div>
  );
}

