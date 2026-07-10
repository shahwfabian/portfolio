type VisualKey = "alphaforge" | "regime" | "audri" | "nal";

function AlphaForgeVisual() {
  return (
    <svg viewBox="0 0 320 120" className="h-auto w-full" role="img" aria-label="Schematic chart comparing strategy performance gross and net of transaction costs">
      <line x1="8" y1="102" x2="312" y2="102" className="stroke-line" strokeWidth="1" />
      <path
        d="M10,86 L80,72 L150,58 L220,46 L300,36"
        fill="none"
        className="stroke-muted"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M10,86 L80,76 L150,68 L220,64 L300,58"
        fill="none"
        className="stroke-signal"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="300" cy="36" r="3" className="fill-muted" />
      <circle cx="300" cy="58" r="3" className="fill-signal" />
      <text x="230" y="30" className="fill-muted font-mono" fontSize="9">Gross</text>
      <text x="196" y="76" className="fill-signal font-mono" fontSize="9">Net of costs</text>
    </svg>
  );
}

function RegimeVisual() {
  return (
    <svg viewBox="0 0 320 120" className="h-auto w-full" role="img" aria-label="Schematic chart of a strategy line behaving differently across a calm and a volatile market regime">
      <rect x="8" y="8" width="152" height="96" className="fill-muted" opacity="0.06" />
      <rect x="160" y="8" width="152" height="96" className="fill-signal" opacity="0.08" />
      <line x1="8" y1="104" x2="312" y2="104" className="stroke-line" strokeWidth="1" />
      <path
        d="M10,70 L45,66 L80,72 L115,64 L150,68 L170,50 L195,74 L220,42 L245,80 L270,48 L300,66"
        fill="none"
        className="stroke-ink"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="16" y="20" className="fill-muted font-mono" fontSize="9">LOW-VOLATILITY</text>
      <text x="166" y="20" className="fill-signal font-mono" fontSize="9">HIGH-VOLATILITY</text>
    </svg>
  );
}

function AudriVisual() {
  const stages = ["Research", "Analyze", "Draft", "Refine"];
  const xs = [30, 120, 210, 296];
  return (
    <svg viewBox="0 0 320 90" className="h-auto w-full" role="img" aria-label="Four-stage workflow: research, analyze, draft, refine">
      <line x1={xs[0]} y1="34" x2={xs[3]} y2="34" className="stroke-line" strokeWidth="1" />
      {xs.map((x, i) => (
        <g key={stages[i]}>
          <circle cx={x} cy="34" r="5" className="fill-signal" />
          <text x={x} y="60" textAnchor="middle" className="fill-muted font-mono" fontSize="9">
            {stages[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NalVisual() {
  return (
    <svg viewBox="0 0 320 90" className="h-auto w-full" role="img" aria-label="Device lookup time reduced from 15 to 20 minutes down to under 2 minutes">
      <text x="10" y="40" className="fill-muted font-mono" fontSize="11">
        15–20 min
      </text>
      <text x="10" y="58" className="fill-muted font-mono" fontSize="8">
        before
      </text>
      <line x1="115" y1="38" x2="165" y2="38" className="stroke-line" strokeWidth="1" />
      <path d="M159,33 L165,38 L159,43" fill="none" className="stroke-line" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <text x="180" y="42" className="fill-signal font-mono" fontSize="16">
        &lt;2 min
      </text>
      <text x="180" y="60" className="fill-muted font-mono" fontSize="8">
        after
      </text>
    </svg>
  );
}

export function ProjectVisual({ visual }: { visual: VisualKey }) {
  const Visual = {
    alphaforge: AlphaForgeVisual,
    regime: RegimeVisual,
    audri: AudriVisual,
    nal: NalVisual,
  }[visual];

  return (
    <div className="mt-4 border-y border-line py-4">
      <Visual />
      <p className="mt-2 font-mono text-[11px] text-muted">
        Illustrative overview, not a live screenshot.
      </p>
    </div>
  );
}
