import React from 'react';

export const TechCube: React.FC<{ size?: number, className?: string }> = ({ size = 100, className = '' }) => {
  // Half size for translateZ calculation
  const style = {
    width: `${size}px`,
    height: `${size}px`,
  } as React.CSSProperties;

  // We need to override the translateZ in JS if size changes, or stick to CSS classes if fixed.
  // For simplicity in this demo, we rely on the CSS classes which assume a 100px base size (50px translateZ).
  // To make it dynamic, we'd use inline styles for transforms. Here we scale the wrapper instead.

  return (
    <div className={`relative perspective-1000 ${className}`} style={{ width: size, height: size }}>
       <div className="cube-wrapper">
          <div className="cube-face cube-face-front"><div className="w-2 h-2 bg-primary rounded-full opacity-50"></div></div>
          <div className="cube-face cube-face-back"></div>
          <div className="cube-face cube-face-right"></div>
          <div className="cube-face cube-face-left"></div>
          <div className="cube-face cube-face-top"></div>
          <div className="cube-face cube-face-bottom"></div>
          
          {/* Inner Core */}
          <div className="absolute inset-0 m-auto w-1/2 h-1/2 bg-primary/20 blur-md rounded-full animate-pulse"></div>
       </div>
    </div>
  );
};

export const BackgroundShard: React.FC<{ 
  content: string; 
  top: string; 
  left: string; 
  delay?: number;
  scale?: number;
  blur?: number;
  className?: string;
}> = ({ content, top, left, delay = 0, scale = 1, blur = 0, className = '' }) => {
  return (
    <div 
      className={`shard-3d absolute font-mono font-bold text-white/5 pointer-events-none select-none ${className}`}
      style={{ 
        top, 
        left, 
        animationDelay: `${delay}s`, 
        transform: `scale(${scale})`,
        filter: `blur(${blur}px)`,
        fontSize: '4rem',
        zIndex: 0
      }}
    >
      {content}
    </div>
  );
};
