// components/ui/JackfruitButton.tsx
// A custom button styled as a thick-stroke organic jackfruit silhouette.
// Support both 'outline' (transparent with thick stroke) and 'filled' (solid filled) styles.
// Supports sizes: 'sm' (small for card buttons) or 'md' (medium default).
import React from "react";

interface JackfruitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** Button style variant: 'outline' or 'filled' */
  variant?: "outline" | "filled";
  /** Sizing of the button: 'sm' (small) or 'md' (medium/default) */
  size?: "sm" | "md";
  /** Custom text color classes */
  textClass?: string;
  /** Custom stroke / fill color class */
  colorClass?: string;
}

export default function JackfruitButton({
  children,
  className = "",
  variant = "outline",
  size = "md",
  textClass,
  colorClass = "text-brand-green",
  ...props
}: JackfruitButtonProps) {
  const isFilled = variant === "filled";
  const isSmall = size === "sm";

  // Padding and font sizes based on size configuration
  const sizeClasses = isSmall
    ? "px-6 py-3.5 text-xs font-bold"
    : "px-12 py-6 text-xl font-bold";
  
  const defaultTextClass = isFilled
    ? "text-white group-hover:text-brand-green"
    : "text-brand-green group-hover:text-white";

  const pathClass = isFilled
    ? "fill-current stroke-current group-hover:fill-transparent"
    : "fill-transparent stroke-current group-hover:fill-current";

  // Stroke width adapts to button size to keep proportions perfect
  const strokeWidth = isSmall ? "5.5" : "4.5";

  return (
    <button
      className={`group relative inline-flex items-center justify-center font-flavours bg-transparent border-0 focus:outline-none cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-98 ${sizeClasses} ${className} ${colorClass}`}
      {...props}
    >
      {/* Jackfruit shape background layer */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <svg
          viewBox="0 0 240 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/*
            Organic, playful wobbly pill shape.
            Gives a hand-drawn, wobbly "pebble" feel.
          */}
          <path
            d="
              M 20,45
              C 20,22 55,14 120,10
              C 185,6 220,22 220,45
              C 220,68 185,82 120,80
              C 55,78 20,68 20,45
              Z
            "
            className={`transition-all duration-500 ease-out ${pathClass}`}
            strokeWidth={strokeWidth}
          />
        </svg>
      </div>

      {/* Button Text */}
      <span className={`relative z-10 transition-colors duration-500 ease-out ${textClass || defaultTextClass}`}>
        {children}
      </span>
    </button>
  );
}
