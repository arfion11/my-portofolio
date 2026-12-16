import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, X, RotateCw, Minus, Play } from 'lucide-react';

// A simulated regression run. Test names and timings are sample data,
// written for this page; they are not results from any real product.
const TESTS = [
  { area: 'search', name: 'shows results for a partial title' },
  { area: 'player', name: 'resumes from the last position after relaunch' },
  { area: 'player', name: 'keeps playing while browsing other pages', flaky: true },
  { area: 'downloads', name: 'plays a downloaded episode offline', notOn: 'web' },
  { area: 'analytics', name: 'sends play_start once per play' },
  { area: 'auth', name: 'sends an expired session back to login' },
];

const PLATFORMS = [
  { id: 'android', label: 'Android', device: 'Pixel emulator' },
  { id: 'ios', label: 'iOS', device: 'iPhone simulator' },
  { id: 'web', label: 'Web', device: 'Chromium' },
];

// Deterministic fake durations per platform, so a re-run looks the same.
function duration(platformIndex, testIndex) {
  const n = (platformIndex * 7 + testIndex * 13) % 17;
  return (0.6 + n * 0.23).toFixed(1);
}

// Pre-compute every frame of the run: one frame per visible state change.
function buildFrames(platformId) {
  const pIndex = PLATFORMS.findIndex((p) => p.id === platformId);
  const frames = [[]];
  const rows = [];
  const push = () => frames.push(rows.map((r) => ({ ...r })));

  TESTS.forEach((t, i) => {
    const base = { key: `${t.area}-${i}`, area: t.area, name: t.name };
    if (t.notOn === platformId) {
      rows.push({ ...base, status: 'skip', note: 'not on web' });
      push();
      return;
    }
    rows.push({ ...base, status: 'running' });
    push();
    if (t.flaky) {
      rows[rows.length - 1] = { ...base, status: 'fail', note: 'timeout, retrying' };
      push();
      rows[rows.length - 1] = { ...base, status: 'running', note: 'retry 1' };
      push();
      rows[rows.length - 1] = {
        ...base,
        status: 'flaky',
        time: duration(pIndex, i),
        note: 'passed on retry',
      };
      push();
      return;
    }
    rows[rows.length - 1] = { ...base, status: 'pass', time: duration(pIndex, i) };
    push();
  });
  return frames;
}

function StatusIcon({ status }) {
  if (status === 'running')
    return <RotateCw size={15} className="spinner text-[#9FB3C6]" aria-hidden="true" />;
  if (status === 'pass')
    return <Check size={15} strokeWidth={3} className="text-[#6FD49B]" aria-hidden="true" />;
  if (status === 'flaky')
    return <Check size={15} strokeWidth={3} className="text-[#F6DC4C]" aria-hidden="true" />;
  if (status === 'fail')
    return <X size={15} strokeWidth={3} className="text-[#FF8F75]" aria-hidden="true" />;
  return <Minus size={15} className="text-[#A9BACA]" aria-hidden="true" />;
}

const STATUS_TEXT = {
  running: 'running',
  pass: 'passed',
  flaky: 'flaky',
  fail: 'failed',
  skip: 'skipped',
};

export default function TestRunSim() {
  const [platform, setPlatform] = useState('android');
  const [frame, setFrame] = useState(0);
  const [runId, setRunId] = useState(0);
  const frames = useMemo(() => buildFrames(platform), [platform]);
  const timer = useRef(null);
  const last = frames.length - 1;

  const start = useCallback(() => {
    setFrame(0);
    setRunId((n) => n + 1);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setFrame(last);
      return undefined;
    }
    let f = 0;
    const tick = () => {
      f += 1;
      setFrame(f);
      if (f < last) timer.current = window.setTimeout(tick, 260 + (f % 3) * 90);
    };
    timer.current = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer.current);
  }, [runId, platform, last]);

  const rows = frames[Math.min(frame, last)];
  const done = frame >= last;
  const passed = rows.filter((r) => r.status === 'pass').length;
  const flaky = rows.filter((r) => r.status === 'flaky').length;
  const skipped = rows.filter((r) => r.status === 'skip').length;
  const device = PLATFORMS.find((p) => p.id === platform).device;

  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl bg-console text-[#DCE4EC] shadow-[0_30px_60px_-30px_rgba(23,34,45,0.55)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div
            role="group"
            aria-label="Platform for the simulated run"
            className="flex gap-1 rounded-full bg-white/5 p-1"
          >
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={platform === p.id}
                onClick={() => {
                  setPlatform(p.id);
                  setFrame(0);
                }}
                className={`min-h-[36px] rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-[#F6DC4C] ${
                  platform === p.id
                    ? 'bg-[#DCE4EC] text-console'
                    : 'text-[#B8C6D3] hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={start}
            disabled={!done}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-3 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-[#F6DC4C] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play size={14} aria-hidden="true" />
            {done ? 'Run again' : 'Running'}
          </button>
        </div>

        <div className="px-4 pb-4 pt-3 font-mono text-[0.8125rem] leading-relaxed sm:text-sm">
          <p className="text-[#9FB3C6]">
            <span className="text-[#6FD49B]">$</span> run regression --device &quot;{device}&quot;
          </p>
          <ol className="mt-2 min-h-[13.5rem] space-y-1.5" aria-label="Sample test results">
            {rows.map((r) => (
              <li
                key={`${runId}-${platform}-${r.key}`}
                className="row-in grid grid-cols-[1.1rem_1fr_auto] items-start gap-2"
              >
                <span className="mt-[0.2rem]">
                  <StatusIcon status={r.status} />
                </span>
                <span>
                  <span className="text-[#A9BACA]">{r.area} › </span>
                  <span className={r.status === 'skip' ? 'text-[#A9BACA]' : ''}>{r.name}</span>
                  {r.note && <span className="text-[#C9B85A]"> ({r.note})</span>}
                  <span className="sr-only">: {STATUS_TEXT[r.status]}</span>
                </span>
                <span className="tabular-nums text-[#A9BACA]">{r.time ? `${r.time}s` : ''}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-white/10 pt-3" aria-live="polite">
            {done ? (
              <>
                <span className="text-[#6FD49B]">{passed} passed</span>
                {flaky > 0 && <span className="text-[#F6DC4C]">, {flaky} flaky</span>}
                {skipped > 0 && <span className="text-[#9FB3C6]">, {skipped} skipped</span>}
              </>
            ) : (
              <span className="text-[#9FB3C6]">Running…</span>
            )}
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] leading-snug text-graphite">
        Simulated run with sample tests and timings, not results from a real product. The flaky test
        shows why retries get reported, not hidden.
      </figcaption>
    </figure>
  );
}
