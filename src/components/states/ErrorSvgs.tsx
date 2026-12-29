export function Error404Svg() {
  return (
    <svg
      viewBox="0 0 360 240"
      width="320"
      height="213"
      className="mx-auto block max-w-full"
      aria-hidden="true"
    >
      <circle cx="180" cy="120" r="96" fill="var(--svg-soft)" />
      <g className="anim-orbit-cw">
        <circle
          cx="180"
          cy="120"
          r="84"
          fill="none"
          stroke="var(--svg-primary)"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="14 10 4 10"
        />
        <circle cx="264" cy="120" r="6" fill="var(--svg-secondary)" />
        <circle cx="96" cy="120" r="5" fill="var(--svg-primary)" />
      </g>
      <circle
        cx="180"
        cy="120"
        r="58"
        fill="var(--svg-surface)"
        stroke="var(--border-card)"
        strokeWidth="1.5"
      />
      <circle
        cx="180"
        cy="120"
        r="46"
        fill="none"
        stroke="var(--border-divider)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <g className="anim-needle-scan">
        <polygon points="180,74 190,120 180,129 170,120" fill="var(--svg-primary)" />
        <polygon points="180,166 190,120 180,111 170,120" fill="var(--text-muted)" fillOpacity="0.55" />
        <circle cx="180" cy="120" r="6.5" fill="var(--text-primary)" stroke="var(--bg-surface)" strokeWidth="2" />
      </g>
      <g className="anim-float">
        <rect
          x="30"
          y="58"
          width="66"
          height="28"
          rx="14"
          fill="var(--svg-surface)"
          stroke="var(--svg-primary)"
          strokeOpacity="0.38"
        />
        <text
          x="63"
          y="76"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="700"
          fill="var(--svg-primary)"
        >
          /week
        </text>
      </g>
      <g className="anim-float-delay">
        <rect
          x="266"
          y="156"
          width="64"
          height="28"
          rx="14"
          fill="var(--svg-surface)"
          stroke="var(--svg-secondary)"
          strokeOpacity="0.6"
        />
        <text
          x="298"
          y="174"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="700"
          fill="var(--text-primary)"
        >
          ? 404
        </text>
      </g>
    </svg>
  );
}

export function ErrorCrashSvg() {
  return (
    <svg
      viewBox="0 0 360 240"
      width="320"
      height="213"
      className="mx-auto block max-w-full"
      aria-hidden="true"
    >
      <path
        d="M 30 120 H 112 M 248 120 H 330 M 180 22 V 62 M 180 178 V 218"
        stroke="var(--border-card)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="anim-trace"
        d="M 30 120 H 112 M 248 120 H 330"
        stroke="var(--error-fg)"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g className="anim-spin-ease">
        <circle
          cx="180"
          cy="120"
          r="76"
          fill="none"
          stroke="var(--svg-primary)"
          strokeOpacity="0.28"
          strokeWidth="2.5"
          strokeDasharray="105 68 28 68"
          strokeLinecap="round"
        />
        <circle
          cx="180"
          cy="120"
          r="76"
          fill="none"
          stroke="var(--error-fg)"
          strokeOpacity="0.65"
          strokeWidth="2.5"
          strokeDasharray="40 440"
          strokeLinecap="round"
        />
      </g>
      <g className="anim-prism">
        <polygon
          points="180,62 234,120 180,178 126,120"
          fill="var(--error-bg)"
          stroke="var(--error-fg)"
          strokeOpacity="0.55"
          strokeWidth="1.8"
        />
        <polygon points="180,78 218,120 180,162 142,120" fill="var(--svg-surface)" />
        <rect x="176" y="96" width="8" height="28" rx="4" fill="var(--error-fg)" />
        <circle cx="180" cy="136" r="5" fill="var(--error-fg)" />
      </g>
    </svg>
  );
}

export function ErrorOfflineSvg() {
  return (
    <svg
      viewBox="0 0 360 240"
      width="320"
      height="213"
      className="mx-auto block max-w-full"
      aria-hidden="true"
    >
      <circle className="anim-wave-1" cx="180" cy="126" r="64" fill="none" stroke="var(--warning-fg)" strokeWidth="2" />
      <circle className="anim-wave-2" cx="180" cy="126" r="64" fill="none" stroke="var(--svg-primary)" strokeWidth="2" />
      <circle className="anim-wave-3" cx="180" cy="126" r="64" fill="none" stroke="var(--svg-secondary)" strokeWidth="2" />
      <g className="anim-float">
        <path
          d="M 118 154 H 246 C 266 154 280 140 280 122 C 280 105 268 92 252 90 C 246 66 224 50 198 50 C 174 50 154 64 146 84 C 142 83 138 82 134 82 C 110 82 92 100 92 122 C 92 140 104 154 118 154 Z"
          fill="var(--svg-surface)"
          stroke="var(--border-card)"
          strokeWidth="2"
        />
        <path d="M 158 112 A 32 32 0 0 1 202 112" fill="none" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 168 126 A 18 18 0 0 1 192 126" fill="none" stroke="var(--warning-fg)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="180" cy="138" r="4" fill="var(--warning-fg)" />
        <line x1="154" y1="142" x2="208" y2="90" stroke="var(--warning-fg)" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ErrorMissingFileSvg() {
  return (
    <svg
      viewBox="0 0 360 240"
      width="320"
      height="213"
      className="mx-auto block max-w-full"
      aria-hidden="true"
    >
      <rect
        className="anim-dash-march"
        x="108"
        y="30"
        width="124"
        height="156"
        rx="16"
        fill="var(--bg-subtle)"
        stroke="var(--border-control)"
        strokeWidth="1.8"
      />
      <g className="anim-float">
        <path
          d="M 134 46 H 214 L 246 78 V 198 C 246 206 240 212 232 212 H 134 C 126 212 120 206 120 198 V 60 C 120 52 126 46 134 46 Z"
          fill="var(--svg-surface)"
          stroke="var(--svg-primary)"
          strokeOpacity="0.45"
          strokeWidth="1.8"
        />
        <path d="M 214 46 V 78 H 246" fill="var(--svg-soft)" stroke="var(--svg-primary)" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="142" y="100" width="76" height="8" rx="4" fill="var(--svg-soft)" />
        <rect x="142" y="120" width="60" height="8" rx="4" fill="var(--border-divider)" />
        <rect x="142" y="140" width="68" height="8" rx="4" fill="var(--border-divider)" />
      </g>
      <g className="anim-float-delay">
        <circle cx="244" cy="176" r="30" fill="var(--svg-soft)" stroke="var(--svg-primary)" strokeWidth="2" />
        <rect x="232" y="174" width="24" height="18" rx="5" fill="var(--svg-primary)" />
        <path d="M 237 174 V 167 A 7 7 0 0 1 251 167 V 174" fill="none" stroke="var(--svg-primary)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="244" cy="183" r="2.5" fill="var(--accent-fg)" />
      </g>
    </svg>
  );
}
