import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, UserCheck } from 'lucide-react';
import { workflow, workflowMessage } from '../../content';

const AUTOPLAY_MS = 5000;

/*
 * Current workflow: an interactive 7-step flow.
 * - Tabs (arrow keys, Home/End) pick a step; the panel shows its detail.
 * - It plays through the steps on its own once in view, until the visitor
 *   interacts or presses Pause. No autoplay with reduced motion.
 * - Steps where a person reviews, checks or verifies are marked as
 *   "I decide" checkpoints.
 */
export default function Workflow() {
  const [active, setActive] = useState(0);
  // What the visitor wants (autoplay on/off) is kept apart from whether the
  // section is on screen, so scrolling never overrides a press of Play or Pause.
  const [wantsAutoplay, setWantsAutoplay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const tabsRef = useRef([]);
  const step = workflow[active];
  const last = workflow.length - 1;
  const playing = wantsAutoplay && inView;

  // "In view" = the section crosses the middle band of the screen. This works
  // even when the section is taller than the viewport (phones).
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '-35% 0px -35% 0px',
    });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const t = window.setTimeout(() => setActive((i) => (i === last ? 0 : i + 1)), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [playing, active, last]);

  // Any manual choice stops autoplay; Play through turns it back on.
  const choose = useCallback((i, focus = false) => {
    setActive(i);
    setWantsAutoplay(false);
    if (focus) tabsRef.current[i]?.focus();
  }, []);

  const onKeyDown = (e) => {
    const keys = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (e.key in keys) {
      e.preventDefault();
      choose(keys[e.key], true);
    }
  };

  const togglePlay = () => setWantsAutoplay((v) => !v);

  return (
    <section
      id="workflow"
      ref={sectionRef}
      aria-labelledby="workflow-title"
      className="relative overflow-hidden bg-console py-20 text-[#E6ECF2] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#DCE4EC_1px,transparent_1px),linear-gradient(90deg,#DCE4EC_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="page relative">
        <div className="reveal max-w-3xl">
          <p className="text-lg text-[#A9BACA]">Current workflow</p>
          <h2
            id="workflow-title"
            className="mt-2 font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
          >
            {workflowMessage.headline}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-[#C3CFDA] sm:text-xl">{workflowMessage.body}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-[#C3CFDA]">
            <li className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#6FD49B]" aria-hidden="true" />
              Work step
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-marker" aria-hidden="true" />I decide
              (human checkpoint)
            </li>
          </ul>
        </div>

        <div className="reveal mt-12 grid gap-6 lg:grid-cols-[19rem_1fr] lg:gap-10">
          {/* Step list: a row of numbers on small screens, a labelled list on large ones */}
          <div
            role="tablist"
            aria-label="Workflow steps"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="relative grid grid-cols-7 gap-1.5 lg:grid-cols-1 lg:gap-1"
          >
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-[1.35rem] top-5 hidden w-px bg-white/15 lg:block"
            />
            {workflow.map((s, i) => {
              const selected = i === active;
              const done = i < active;
              return (
                <button
                  key={s.short}
                  ref={(el) => (tabsRef.current[i] = el)}
                  role="tab"
                  type="button"
                  id={`wf-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="wf-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  className={`wf-tab group relative flex min-h-[44px] items-center justify-center gap-3 rounded-xl px-1 py-1.5 text-left transition-colors lg:justify-start lg:px-2 ${
                    selected ? 'bg-white/[0.09]' : 'hover:bg-white/[0.05]'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm transition-[background-color,border-color,color,transform] duration-300 ${
                      selected
                        ? s.human
                          ? 'scale-110 border-marker bg-marker text-ink'
                          : 'scale-110 border-[#6FD49B] bg-[#6FD49B] text-ink'
                        : done
                          ? s.human
                            ? 'border-marker/70 bg-console text-marker'
                            : 'border-[#6FD49B]/70 bg-console text-[#8FE0B0]'
                          : 'border-white/25 bg-console text-[#A9BACA]'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`hidden text-[0.9375rem] font-medium lg:inline ${
                      selected ? 'text-white' : 'text-[#B9C7D4] group-hover:text-white'
                    }`}
                  >
                    {s.short}
                  </span>
                  {s.human && (
                    <span className="ml-auto hidden rounded-full border border-marker/50 px-2 py-0.5 text-xs text-marker lg:inline">
                      I decide
                    </span>
                  )}
                  <span className="sr-only lg:hidden">{s.short}</span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            id="wf-panel"
            role="tabpanel"
            aria-labelledby={`wf-tab-${active}`}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
          >
            {/* Progress track across all steps */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {workflow.map((s, i) => (
                <span
                  key={s.short}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
                >
                  <span
                    className={`absolute inset-0 origin-left rounded-full transition-transform duration-500 ease-out ${
                      s.human ? 'bg-marker' : 'bg-[#6FD49B]'
                    }`}
                    style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                  />
                </span>
              ))}
            </div>

            <div key={active} className="wf-swap mt-8 flex-1">
              <p className="font-mono text-sm text-[#A9BACA]">
                Step {active + 1} of {workflow.length}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {step.title}
              </h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#D5DEE6] sm:text-xl">
                {step.body}
              </p>

              {step.human && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-marker/40 bg-marker/[0.08] p-4">
                  <UserCheck size={20} className="mt-0.5 shrink-0 text-marker" aria-hidden="true" />
                  <p className="text-[0.9375rem] leading-snug">
                    <span className="font-semibold text-marker">I decide. </span>
                    {step.checkpoint}
                  </p>
                </div>
              )}

              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tools">
                {step.tools.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-white/15 px-2.5 py-1 text-sm text-[#DCE4EC]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => choose(active === 0 ? last : active - 1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
                  aria-label="Previous step"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => choose(active === last ? 0 : active + 1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
                  aria-label="Next step"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium transition-colors hover:bg-white/10"
              >
                {wantsAutoplay ? (
                  <Pause size={16} aria-hidden="true" />
                ) : (
                  <Play size={16} aria-hidden="true" />
                )}
                {wantsAutoplay ? 'Pause' : 'Play through'}
              </button>
            </div>

            {/* Autoplay timer */}
            {playing && (
              <span
                key={`timer-${active}`}
                aria-hidden="true"
                className="wf-timer absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white/40"
                style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
              />
            )}
          </div>
        </div>
        <p className="reveal mt-8 text-[0.9375rem] text-[#C3CFDA]">
          A public version of this setup, with made-up data:{' '}
          <a
            href="#qa-kit"
            className="font-semibold text-white underline decoration-marker decoration-2 underline-offset-4 hover:text-marker"
          >
            QA workflow kit
          </a>
          .
        </p>
      </div>
    </section>
  );
}
