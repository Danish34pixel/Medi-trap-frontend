import React from "react";

/**
 * The Meditrap medicine logo (capsule + tablet). Drop-in replacement for
 * lucide's <Pill />: accepts `size` (px) or sizing classes such as "w-8 h-8".
 * Colour classes (text-*) are ignored because the logo has its own colours —
 * on gradient tiles put it on a white background (see usages).
 */
export default function MedicineIcon({ size, className = "", alt = "Medicine", ...props }) {
  const style = size ? { width: size, height: size } : undefined;
  return (
    <img
      src="/medicine-icon.png"
      alt={alt}
      draggable={false}
      style={style}
      className={`inline-block object-contain shrink-0 ${className}`}
      {...props}
    />
  );
}
