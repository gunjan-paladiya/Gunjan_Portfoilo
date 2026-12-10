import React from "react";

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

export function TechLogo({ name, size = 64, className = "" }: TechLogoProps) {
  const n = name.toLowerCase();

  if (n.includes("python")) {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={className}>
        <path
          d="M54.5 5C29.4 5 30.6 15.9 30.6 15.9L30.7 27.2H55v3.4H21.2S5 28.7 5 54.3s14.2 24.8 14.2 24.8l8.5-.1v-12s-.5-14.3 14-14.3h24.2s13.5.2 13.5-13.1V18.2S82.4 5 54.5 5zm-14 8.2c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z"
          fill="#3776AB"
        />
        <path
          d="M55.5 105c25.1 0 23.9-10.9 23.9-10.9l-.1-11.3H55v-3.4h33.8S105 81.3 105 55.7s-14.2-24.8-14.2-24.8l-8.5.1v12s.5 14.3-14 14.3H44.1s-13.5-.2-13.5 13.1v21.5S27.6 105 55.5 105zm14-8.2c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (n.includes("git")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#F05032">
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.529-.527-.667-1.29-.413-1.944L12.796 8.93v5.798c.32.17.604.415.82.723.72.719.72 1.886 0 2.605-.719.719-1.881.719-2.6 0-.721-.719-.721-1.886 0-2.605.285-.286.643-.472 1.026-.549V8.895c-.383-.077-.741-.263-1.026-.549-.529-.527-.667-1.29-.413-1.944L7.844 3.642 0.454 11.032c-.604.604-.604 1.582 0 2.188l10.48 10.478c.604.604 1.582.604 2.186 0l10.426-10.428c.604-.603.604-1.582 0-2.188z" />
      </svg>
    );
  }

  if (n.includes("power bi")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
        <rect x="10" y="30" width="10" height="24" rx="2" fill="#E6AD10" />
        <rect x="25" y="18" width="10" height="36" rx="2" fill="#F2C811" />
        <rect x="40" y="8" width="10" height="46" rx="2" fill="#D99B00" />
      </svg>
    );
  }

  if (n.includes("sql")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
        <ellipse cx="32" cy="16" rx="18" ry="7" stroke="#000" strokeWidth="2.5" fill="#f5f5f5" />
        <path d="M14 16v32c0 3.866 8.059 7 18 7s18-3.134 18-7V16" stroke="#000" strokeWidth="2.5" />
        <path d="M14 27c0 3.866 8.059 7 18 7s18-3.134 18-7" stroke="#000" strokeWidth="2" />
        <path d="M14 38c0 3.866 8.059 7 18 7s18-3.134 18-7" stroke="#000" strokeWidth="2" />
      </svg>
    );
  }

  if (n.includes("pytorch")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
        <path
          d="M44.7 21.3l-4.2 4.2a13 13 0 1 1-18.4 0l9.9-9.9V6L17.9 20.1a19 19 0 1 0 26.8 1.2z"
          fill="#EE4C2C"
        />
        <circle cx="39" cy="15" r="3" fill="#EE4C2C" />
      </svg>
    );
  }

  if (n.includes("aws")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
        <text x="32" y="34" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="18" fill="#111">
          AWS
        </text>
        <path d="M14 41c10 7 26 7 36 0" stroke="#FF9900" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M45 38l6 2-2 6" stroke="#FF9900" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes("docker")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
        <rect x="14" y="26" width="8" height="7" rx="1" fill="#2496ED" />
        <rect x="24" y="26" width="8" height="7" rx="1" fill="#2496ED" />
        <rect x="34" y="26" width="8" height="7" rx="1" fill="#2496ED" />
        <rect x="24" y="17" width="8" height="7" rx="1" fill="#2496ED" />
        <rect x="34" y="17" width="8" height="7" rx="1" fill="#2496ED" />
        <path d="M10 36h40c-1 10-9 16-20 16S11 46 10 36z" fill="#2496ED" />
      </svg>
    );
  }

  if (n.includes("snowflake")) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none" stroke="#29B5E8" strokeWidth="3" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="56" />
        <line x1="11" y1="20" x2="53" y2="44" />
        <line x1="53" y1="20" x2="11" y2="44" />
        <circle cx="32" cy="32" r="5" fill="#fff" />
      </svg>
    );
  }

  const label = name
    .split(/[\s/&]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-2xl border border-black/10 bg-white flex items-center justify-center font-mono font-bold text-black shadow-xs ${className}`}
    >
      <span className="text-xl tracking-tight">{label}</span>
    </div>
  );
}
