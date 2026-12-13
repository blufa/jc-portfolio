const PALETTES = [
  { bg: "#111a27", fg: "#55daf9" },
  { bg: "#0068ff", fg: "#e8f0ff" },
  { bg: "#0052cc", fg: "#ffffff" },
  { bg: "#1c2738", fg: "#0068ff" },
];

const PATTERNS = ["diagonal", "grid", "blocks"] as const;

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/**
 * Visuel de substitution déterministe (pas de dépendance, SVG inline) pour les projets
 * sans vraie capture d'écran : initiales + palette + motif choisis à partir du slug, pour
 * que chaque carte ait une identité distincte plutôt qu'un rectangle vide répété.
 */
export function ProjectMark({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const h = hashString(slug);
  const palette = PALETTES[h % PALETTES.length];
  const pattern = PATTERNS[Math.floor(h / PALETTES.length) % PATTERNS.length];
  const patternId = `pm-${slug.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ background: palette.bg }}>
      <svg className="absolute inset-0 h-full w-full" aria-hidden focusable="false">
        <defs>
          {pattern === "diagonal" ? (
            <pattern id={patternId} width="18" height="18" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="18" stroke={palette.fg} strokeOpacity="0.2" strokeWidth="2" />
            </pattern>
          ) : null}
          {pattern === "grid" ? (
            <pattern id={patternId} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.6" fill={palette.fg} fillOpacity="0.3" />
            </pattern>
          ) : null}
          {pattern === "blocks" ? (
            <pattern id={patternId} width="34" height="34" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="17" height="17" fill={palette.fg} fillOpacity="0.12" />
              <rect x="17" y="17" width="17" height="17" fill={palette.fg} fillOpacity="0.12" />
            </pattern>
          ) : null}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <span
        aria-hidden
        className="absolute bottom-3 right-4 select-none font-extrabold leading-none tracking-tight"
        style={{ color: palette.fg, fontSize: "clamp(32px, 8vw, 96px)", opacity: 0.92 }}
      >
        {initials(name)}
      </span>
    </div>
  );
}
