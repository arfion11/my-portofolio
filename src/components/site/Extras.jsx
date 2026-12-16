import { Smartphone, Tablet, Globe, Tv, Car, Watch } from 'lucide-react';

/* ---------- Platform row for the Impact section ---------- */
const PLATFORM_ICONS = [
  { label: 'Android', Icon: Smartphone },
  { label: 'iOS', Icon: Smartphone },
  { label: 'Web', Icon: Globe },
  { label: 'Android TV', Icon: Tv },
  { label: 'Android Auto', Icon: Car },
  { label: 'Huawei watches', Icon: Watch },
];

export function PlatformRow() {
  return (
    <ul
      className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3"
      aria-label="Platforms"
    >
      {PLATFORM_ICONS.map(({ label, Icon }) => (
        <li
          key={label}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-rule bg-paper px-2 py-3 text-center text-[0.8125rem] leading-tight"
        >
          <Icon size={20} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Case study diagrams ---------- */

// One codebase with shared test IDs, running on two platforms.
export function SplitDiagram() {
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-rule bg-paper p-5 sm:p-6">
        <div className="mx-auto max-w-sm rounded-lg bg-console px-4 py-3 text-center font-mono text-sm text-[#DCE4EC]">
          one Mobilewright suite
          <span className="mt-1 block text-[#A9BACA]">same test IDs on both apps</span>
        </div>
        <svg viewBox="0 0 320 48" className="mx-auto block h-12 w-full max-w-sm" aria-hidden="true">
          <path
            d="M160 0 V16 M160 16 H70 V48 M160 16 H250 V48"
            fill="none"
            stroke="#17703F"
            strokeWidth="2"
            className="draw"
          />
        </svg>
        <div className="mx-auto grid max-w-sm grid-cols-2 gap-4">
          {[
            { label: 'Android', Icon: Smartphone },
            { label: 'iOS', Icon: Tablet },
          ].map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 rounded-lg border border-rule bg-sheet px-3 py-3 font-medium"
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 text-[0.9375rem] leading-snug text-graphite">
        Diagram of the approach. Built together with a teammate.
      </figcaption>
    </figure>
  );
}

// The shape of a staged load test: load rises in steps until the system strains.
export function RampDiagram() {
  const steps = [
    [0, 100],
    [60, 100],
    [60, 78],
    [120, 78],
    [120, 56],
    [180, 56],
    [180, 34],
    [240, 34],
    [240, 14],
    [300, 14],
  ];
  const d = steps.map(([x, y], i) => `${i ? 'L' : 'M'}${x + 10} ${y}`).join(' ');
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-rule bg-paper p-5 sm:p-6">
        <svg
          viewBox="0 0 320 120"
          className="block h-auto w-full"
          role="img"
          aria-labelledby="ramp-t"
        >
          <title id="ramp-t">
            Illustration: load increases in stages; the overload appears at the highest stage.
          </title>
          {[100, 78, 56, 34, 14].map((y) => (
            <line key={y} x1="10" x2="310" y1={y} y2={y} stroke="#C9D2DB" strokeWidth="1" />
          ))}
          <path d={d} fill="none" stroke="#17222D" strokeWidth="2.5" className="draw" />
          <rect x="250" y="4" width="60" height="20" rx="4" fill="#B4321A" opacity="0.12" />
          <circle cx="280" cy="14" r="5" fill="#B4321A" className="ping" />
          <text x="10" y="117" fontSize="12" fill="#4A5866" fontFamily="inherit">
            time, in stages
          </text>
          <text x="244" y="11" fontSize="12" fill="#B4321A" fontFamily="inherit" textAnchor="end">
            CPU overload
          </text>
        </svg>
      </div>
      <figcaption className="mt-2 text-[0.9375rem] leading-snug text-graphite">
        Illustration of a staged load test, not measured data. Real numbers stay internal.
      </figcaption>
    </figure>
  );
}
