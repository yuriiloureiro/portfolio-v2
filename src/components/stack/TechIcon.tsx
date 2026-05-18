"use client";

import { useEffect, useState } from "react";

interface TechIconProps {
  icon: string;
  color: string;
  size?: number;
}

interface SimpleIcon {
  path: string;
}

export default function TechIcon({ icon, color, size = 20 }: TechIconProps) {
  const [svgPath, setSvgPath] = useState<string | null>(null);

  useEffect(() => {
    if (icon === "ui") return;

    import("simple-icons")
      .then((mod) => {
        const key = `si${icon.charAt(0).toUpperCase() + icon.slice(1)}`;
        const data = (mod as unknown as Record<string, SimpleIcon>)[key];
        if (data?.path) setSvgPath(data.path);
      })
      .catch(() => setSvgPath(null));
  }, [icon]);

  if (icon === "ui") {
    return (
      <span
        className="inline-block rounded-full"
        style={{
          width: size,
          height: size,
          background: `${color}20`,
          border: `1px solid ${color}`,
        }}
      />
    );
  }

  if (!svgPath) {
    return (
      <span
        className="inline-block rounded"
        style={{ width: size, height: size, background: "transparent" }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d={svgPath} />
    </svg>
  );
}
