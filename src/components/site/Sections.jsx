import { Fragment, useEffect, useState } from 'react';
import {
  Linkedin,
  MapPin,
  Github,
  Gamepad2,
  Download,
  GitBranch,
  Bot,
  Gauge,
  Users,
  Briefcase,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import TestRunSim from './TestRunSim';
import { PlatformRow, SplitDiagram, RampDiagram } from './Extras';
import {
  profile,
  hero,
  about,
  experience,
  caseStudies,
  education,
  certifications,
  contact,
  demoRepo,
  loveopoly,
  qaKit,
} from '../../content';
import portrait560 from '../../assets/img/arfion-560.webp';
import portrait320 from '../../assets/img/arfion-320.webp';
import noiceOpen from '../../assets/img/noice-open-home.webp';
import loveBoard from '../../assets/img/loveopoly-board.webp';
import loveBoard640 from '../../assets/img/loveopoly-board-640.webp';
import qaKitPlan from '../../assets/img/qa-kit-plan.webp';
import qaKitPlan600 from '../../assets/img/qa-kit-plan-600.webp';
import logoNoice from '../../assets/img/logo-noice.webp';
import logoTranstrack from '../../assets/img/logo-transtrack.webp';
import logoTelkom from '../../assets/img/logo-telkom.webp';
import logoBinus from '../../assets/img/logo-binus.svg';
import logoGdg from '../../assets/img/logo-gdg.webp';

const LOGOS = {
  noice: { src: logoNoice, w: 96, h: 96 },
  transtrack: { src: logoTranstrack, w: 308, h: 56 },
  telkom: { src: logoTelkom, w: 79, h: 96 },
  binus: { src: logoBinus, w: 123, h: 73 },
  gdg: { src: logoGdg, w: 96, h: 96 },
};

function Section({ id, title, intro, children, tone = 'paper' }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-20 sm:py-28 ${tone === 'sheet' ? 'bg-sheet' : ''}`}
    >
      <div className="page">
        <div className="reveal max-w-2xl">
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-graphite">{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16"
    >
      {/* faint report-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(#C9D2DB_1px,transparent_1px),linear-gradient(90deg,#C9D2DB_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="page relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-rule bg-sheet px-3 py-1 text-[0.9375rem]">
            <span className="h-2 w-2 rounded-full bg-pass" aria-hidden="true" />
            {profile.role} in {profile.location.split(',')[0]}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]"
          >
            {hero.headline.split(' ').map((w, i) => (
              <Fragment key={i}>
                <span className="word-in" style={{ animationDelay: `${80 + i * 55}ms` }}>
                  {w}
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-graphite [animation-delay:160ms] sm:text-xl">
            {hero.sub}
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
            <a href="#case-studies" className="btn-primary">
              See case studies
            </a>
            <a href={profile.cv} download className="btn-ghost">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <dl className="hero-in mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-rule pt-6 [animation-delay:600ms]">
            <div>
              <dt className="text-sm text-graphite">Manual regression</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">−33%</dd>
            </div>
            <div>
              <dt className="text-sm text-graphite">Platforms tested</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">6</dd>
            </div>
            <div>
              <dt className="text-sm text-graphite">Currently at</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">NOICE</dd>
            </div>
          </dl>
        </div>
        <div className="hero-in [animation-delay:700ms]">
          <TestRunSim />
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title="About" tone="sheet">
      <div className="grid gap-10 md:grid-cols-[17rem_1fr] md:gap-14">
        <figure className="reveal m-0 max-w-[17rem]">
          <img
            src={portrait560}
            srcSet={`${portrait320} 320w, ${portrait560} 560w`}
            sizes="(min-width: 768px) 272px, 70vw"
            width="560"
            height="692"
            loading="lazy"
            decoding="async"
            alt="Portrait of Arfion Rizki Diotama in a dark suit and tie"
            className="aspect-[560/692] w-full rounded-2xl border border-rule object-cover"
          />
        </figure>
        <div className="reveal max-w-[38rem]">
          <p className="font-display text-2xl font-medium leading-snug tracking-tight sm:text-[1.75rem]">
            {about[0]}
          </p>
          <p className="mt-6 text-lg">
            <span className="marked">{about[1]}</span>
          </p>
          <dl className="mt-10 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[0.9375rem] text-graphite">Based in</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-[0.9375rem] text-graphite">Languages</dt>
              <dd className="mt-1">
                {profile.languages.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}

function Bar({ label, hours, max, tone }) {
  return (
    <div className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3">
      <span className="text-[0.9375rem] text-graphite">{label}</span>
      <span className="h-4 overflow-hidden rounded-full bg-rule/60">
        <span
          className={`bar-fill block h-full origin-left rounded-full ${tone}`}
          style={{ width: `${(hours / max) * 100}%` }}
        />
      </span>
      <span className="text-right font-semibold tabular-nums">{hours} h</span>
    </div>
  );
}

const THEME_ICONS = { automation: GitBranch, ai: Bot, performance: Gauge, team: Users };

// Months since Jan 2000, for placing bars on the career track.
const monthIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const nowYm = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};
const jobId = (job) => `job-${job.company.split(/[ ,]/)[0].toLowerCase()}`;

function CareerTrack() {
  const end = nowYm();
  const start = experience.reduce((min, j) => (j.start < min ? j.start : min), end);
  const from = monthIndex(`${start.slice(0, 4)}-01`);
  const to = monthIndex(end) + 1;
  const span = to - from;
  const years = [];
  for (let y = Number(start.slice(0, 4)); y <= Number(end.slice(0, 4)); y += 1) years.push(y);
  const rows = [...experience].reverse();

  return (
    <div className="reveal sheet overflow-hidden bg-paper p-5 sm:p-7">
      <p className="font-semibold">Career track</p>
      <p className="text-[0.9375rem] text-graphite">
        From mobile developer to QA engineer. Select a role to jump to it.
      </p>
      <div className="mt-6">
        <div className="relative ml-0 h-5 sm:ml-44" aria-hidden="true">
          {years.map((y) => (
            <span
              key={y}
              className="absolute top-0 -translate-x-1/2 font-mono text-xs text-graphite first:translate-x-0"
              style={{ left: `${((monthIndex(`${y}-01`) - from) / span) * 100}%` }}
            >
              {y}
            </span>
          ))}
        </div>
        <ol className="mt-2 space-y-3">
          {rows.map((job, i) => {
            const s0 = monthIndex(job.start) - from;
            const e0 = monthIndex(job.end || end) + 1 - from;
            const current = !job.end;
            return (
              <li key={job.company}>
                <a
                  href={`#${jobId(job)}`}
                  className="group grid items-center gap-1 rounded-lg sm:grid-cols-[10.5rem_1fr] sm:gap-3"
                >
                  <span className="text-[0.9375rem] font-medium leading-tight group-hover:underline">
                    {job.company.split(',')[0]}
                    <span className="block text-sm font-normal text-graphite">{job.period}</span>
                  </span>
                  <span className="relative block h-7 rounded-md bg-rule/40">
                    {years.slice(1).map((y) => (
                      <span
                        key={y}
                        aria-hidden="true"
                        className="absolute inset-y-0 w-px bg-rule"
                        style={{ left: `${((monthIndex(`${y}-01`) - from) / span) * 100}%` }}
                      />
                    ))}
                    <span
                      className={`track-bar absolute inset-y-1 rounded ${
                        current ? 'bg-pass' : 'bg-ink/70 group-hover:bg-ink'
                      }`}
                      style={{
                        left: `${(s0 / span) * 100}%`,
                        width: `${((e0 - s0) / span) * 100}%`,
                        transitionDelay: `${150 + i * 120}ms`,
                      }}
                    />
                    {current && (
                      <span className="absolute inset-y-0 right-2 flex items-center text-xs font-semibold text-white">
                        Now
                      </span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function JobHeader({ job, stacked = false }) {
  const logo = job.logo && LOGOS[job.logo];
  const current = !job.end;
  return (
    <div className="flex flex-wrap items-start gap-4">
      <span
        className={`flex h-14 shrink-0 items-center justify-center rounded-xl border border-rule bg-white p-2 ${
          logo && logo.w / logo.h > 2 ? 'w-36 px-3' : 'w-14'
        }`}
      >
        {logo ? (
          <img
            src={logo.src}
            width={logo.w}
            height={logo.h}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-full w-auto max-w-full object-contain"
          />
        ) : (
          <Briefcase size={22} aria-hidden="true" className="text-graphite" />
        )}
      </span>
      <div className="min-w-[12rem] flex-1">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight">{job.role}</h3>
        <p className="mt-1 text-lg">
          {job.company}
          {job.domain && <span className="text-graphite">, {job.domain.toLowerCase()}</span>}
        </p>
      </div>
      <div className={stacked ? 'basis-full' : 'basis-full sm:basis-auto sm:text-right'}>
        <p className="font-semibold">
          <time dateTime={job.start}>{job.period.split(' – ')[0]}</time> –{' '}
          {job.period.split(' – ')[1]}
        </p>
        {job.place && <p className="text-[0.9375rem] text-graphite">{job.place}</p>}
        {current && (
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pass/10 px-2.5 py-0.5 text-sm font-semibold text-pass">
            <span className="h-2 w-2 rounded-full bg-pass" aria-hidden="true" />
            Current role
          </span>
        )}
      </div>
    </div>
  );
}

function Highlights({ items }) {
  return (
    <dl className="mt-7 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-3">
      {items.map((h) => (
        <div key={h.label} className="flex flex-col-reverse justify-end bg-white p-5">
          <dt className="mt-1 text-[0.9375rem] leading-snug text-graphite">{h.label}</dt>
          <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{h.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tools({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools">
      {items.map((t) => (
        <li key={t} className="chip bg-white text-sm">
          {t}
        </li>
      ))}
    </ul>
  );
}

const WIDE = '(min-width: 768px)';

// True on tablets and up; follows window resizes and rotation.
function useWide() {
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(WIDE).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return wide;
}

function ThemeCard({ group: g }) {
  // Tablets and up: the 2x2 grid has room, so every card stays open.
  // Phones: cards start collapsed to keep the section short.
  const wide = useWide();
  const [open, setOpen] = useState(false);
  const shown = wide || open;
  const Icon = THEME_ICONS[g.icon] || GitBranch;
  const bodyId = `theme-${g.icon}`;
  const icon = (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-marker text-ink">
      <Icon size={18} aria-hidden="true" />
    </span>
  );
  return (
    <section className="spotlight sheet-hover rounded-xl border border-rule bg-white p-5 transition-[transform,box-shadow,border-color] sm:p-6">
      <h4 className="font-display text-lg font-semibold">
        {wide ? (
          <span className="flex items-center gap-3">
            {icon}
            {g.theme}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={bodyId}
            className="flex w-full items-center gap-3 text-left"
          >
            {icon}
            <span className="flex-1">
              <span className="block">{g.theme}</span>
              <span className="block font-sans text-sm font-medium text-graphite">
                {open ? 'Hide details' : 'Show details'}
              </span>
            </span>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className={`shrink-0 text-graphite transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </h4>
      <div id={bodyId} hidden={!shown}>
        <Points items={g.points} />
        {g.icon === 'ai' && (
          <a
            href="#workflow"
            className="mt-5 flex items-center justify-between gap-3 rounded-lg bg-console px-4 py-3 text-[#E6ECF2] transition-colors hover:bg-ink"
          >
            <span>
              <span className="block font-display text-lg font-semibold">AI drafts. I decide.</span>
              <span className="text-sm text-[#B9C7D4]">See the 7-step workflow</span>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" className="shrink-0" />
          </a>
        )}
        {g.icon === 'team' ? (
          <div className="mt-4">
            <PlatformRow />
          </div>
        ) : (
          <Tools items={g.tools} />
        )}
      </div>
    </section>
  );
}

export function Experience() {
  const [main, ...rest] = experience;
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Three roles, one direction: from building apps to making sure they work."
      tone="sheet"
    >
      <CareerTrack />

      <article id={jobId(main)} className="reveal sheet mt-8 scroll-mt-24 bg-paper p-5 sm:p-8">
        <JobHeader job={main} />
        {main.highlights && <Highlights items={main.highlights} />}
        <div className="mt-4 rounded-xl border border-rule bg-white p-5">
          <p className="font-semibold">Manual regression time per release</p>
          <p className="text-[0.9375rem] text-graphite">
            After building the Playwright web suite and helping build the Android suite.
          </p>
          <div className="mt-4 space-y-3">
            <Bar label="Before" hours={12} max={12} tone="bg-graphite" />
            <Bar label="After" hours={8} max={12} tone="bg-pass" />
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {main.groups.map((g) => (
            <ThemeCard key={g.theme} group={g} />
          ))}
        </div>
      </article>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        {rest.map((job) => (
          <article
            key={job.company}
            id={jobId(job)}
            className="reveal sheet flex scroll-mt-24 flex-col bg-paper p-5 sm:p-8"
          >
            <JobHeader job={job} stacked />
            {job.highlights && <Highlights items={job.highlights} />}
            <Points items={job.points} />
            <div className="mt-auto">
              <Tools items={job.tools} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Points({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((pt) => (
        <li key={pt} className="relative pl-5">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-ink/50"
          />
          {pt}
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({ cs }) {
  const [open, setOpen] = useState(false);
  const detailsId = `cs-${cs.id}-details`;
  return (
    <article
      aria-labelledby={`cs-${cs.id}`}
      className="reveal spotlight sheet grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12"
    >
      <div>
        <h3
          id={`cs-${cs.id}`}
          className="text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]"
        >
          {cs.title}
        </h3>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
          {cs.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <dl className="space-y-5">
          <div>
            <dt className="font-semibold">Problem</dt>
            <dd className="mt-1 text-graphite">{cs.problem}</dd>
          </div>
          <div className="border-l-4 border-pass pl-4">
            <dt className="font-semibold">Result</dt>
            <dd className="mt-1 text-lg font-medium">{cs.result}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailsId}
          className="btn-ghost mt-6"
        >
          {open ? 'Hide the details' : 'How I did it'}
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <div id={detailsId} hidden={!open} className="cs-details mt-6">
          <p className="font-semibold">What I did</p>
          {cs.flow && (
            <ol className="mb-4 mt-2 grid gap-2 sm:grid-cols-4" aria-label="Workflow">
              {cs.flow.map((step, i) => (
                <li
                  key={step}
                  className="rounded-lg border border-rule bg-paper p-3 text-[0.9375rem] leading-snug"
                >
                  <span className="block font-mono text-xs text-graphite">Step {i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          )}
          <ul className="mt-2 space-y-2 text-graphite">
            {cs.did.map((d) => (
              <li key={d} className="relative pl-5">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-ink/40"
                />
                {d}
              </li>
            ))}
          </ul>
          {cs.visual === 'split' && <SplitDiagram />}
          {cs.visual === 'ramp' && <RampDiagram />}
          {cs.image === 'noice-open' && (
            <figure className="mt-8">
              <img
                src={noiceOpen}
                width="1100"
                height="262"
                loading="lazy"
                decoding="async"
                alt="NOICE Open web player home page, logged out, showing the sidebar, a search bar and a carousel of featured shows"
                className="w-full rounded-xl border border-rule"
              />
              <figcaption className="mt-2 text-[0.9375rem] leading-snug text-graphite">
                NOICE Open (open.noice.id), the public web player covered by the Playwright suite.
                Screenshot of the public, logged-out page taken 16 December 2026. The test code is
                private.
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </article>
  );
}

export function CaseStudies() {
  return (
    <Section
      id="case-studies"
      title="Case studies"
      intro="What the problem was, what I did, and what changed. Written without internal data: no code, tickets or dashboards from NOICE."
    >
      <div className="space-y-6">
        {caseStudies.map((cs) => (
          <CaseStudy key={cs.id} cs={cs} />
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Other projects"
      tone="sheet"
      intro="Things I built on my own time. All of them are public: play the game, or read the code."
    >
      <div className="grid gap-6">
        <article
          aria-labelledby="proj-love"
          className="reveal spotlight sheet sheet-hover grid overflow-hidden bg-paper lg:grid-cols-[1.25fr_1fr]"
        >
          <a
            href={loveopoly.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group relative flex items-center overflow-hidden bg-[#FCE8F0] lg:p-6"
          >
            <img
              src={loveBoard}
              srcSet={`${loveBoard640} 640w, ${loveBoard} 1100w`}
              sizes="(min-width: 1024px) 640px, 100vw"
              width="1100"
              height="688"
              loading="lazy"
              decoding="async"
              alt=""
              className="h-full w-full object-contain object-center lg:rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </a>
          <div className="flex flex-col p-6 sm:p-8">
            <h3
              id="proj-love"
              className="flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-[1.75rem]"
            >
              <Gamepad2 size={26} aria-hidden="true" className="shrink-0" />
              {loveopoly.title}
            </h3>
            <p className="mt-1 text-graphite">{loveopoly.tagline}</p>
            <p className="mt-5">{loveopoly.body}</p>
            <p className="mt-4 border-l-4 border-pass pl-4 text-graphite">{loveopoly.qa}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools">
              {loveopoly.stack.map((t) => (
                <li key={t} className="chip text-sm">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <a
                href={loveopoly.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Play Loveopoly
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={loveopoly.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github size={18} aria-hidden="true" />
                View code
                <span className="sr-only">for Loveopoly (opens in a new tab)</span>
              </a>
            </div>
            <p className="mt-4 text-[0.9375rem] text-graphite">
              Screenshot: a new game against the AI on loveopoly.web.app, 16 December 2026.
            </p>
          </div>
        </article>

        <article
          id="qa-kit"
          aria-labelledby="proj-kit"
          className="reveal spotlight sheet sheet-hover grid scroll-mt-24 overflow-hidden bg-paper lg:grid-cols-[1fr_1.1fr]"
        >
          <div className="flex flex-col p-6 sm:p-8">
            <h3
              id="proj-kit"
              className="flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-[1.75rem]"
            >
              <Bot size={26} aria-hidden="true" className="shrink-0" />
              {qaKit.title}
            </h3>
            <p className="mt-1 text-graphite">{qaKit.tagline}</p>
            <p className="mt-5">{qaKit.body}</p>
            <ul className="mt-4 space-y-2 border-l-4 border-pass pl-4 text-graphite">
              {qaKit.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools">
              {qaKit.stack.map((t) => (
                <li key={t} className="chip text-sm">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-graphite">
              Try it in a minute with Python 3.10 or newer, no account needed:
            </p>
            <code className="mt-2 block rounded-lg bg-console px-4 py-3 font-mono text-sm text-[#8FE0B0]">
              $ {qaKit.demo}
            </code>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <a
                href={qaKit.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github size={18} aria-hidden="true" />
                View code
                <span className="sr-only">for the QA workflow kit (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <figure className="flex flex-col justify-center bg-console p-5 sm:p-8">
            <img
              src={qaKitPlan}
              srcSet={`${qaKitPlan600} 600w, ${qaKitPlan} 900w`}
              sizes="(min-width: 1024px) 560px, 100vw"
              width="900"
              height="765"
              loading="lazy"
              decoding="async"
              alt="The morning card in Discord for a demo shop: one new failure, one bug without a ticket, one known failure, a proposed test case, a question for dev and PM, and four numbered next steps that each say who acts and what to type"
              className="w-full rounded-lg"
            />
            <figcaption className="mt-3 text-[0.9375rem] text-[#B9C7D4]">
              The morning card from the demo. All data is made up.
            </figcaption>
          </figure>
        </article>

        {demoRepo.url && (
          <a
            href={demoRepo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal spotlight dark-card group flex flex-col gap-4 rounded-2xl bg-console p-6 text-[#E6ECF2] transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight">
                <Github size={24} aria-hidden="true" className="shrink-0" />
                {demoRepo.title}
              </span>
              <span className="mt-2 block max-w-2xl text-[#C3CFDA]">{demoRepo.body}</span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {demoRepo.stack.map((t) => (
                  <span key={t} className="rounded-md border border-white/15 px-2 py-0.5 text-sm">
                    {t}
                  </span>
                ))}
              </span>
            </span>
            <span className="btn shrink-0 bg-marker text-ink group-hover:bg-[#FFE873]">
              View code on GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        )}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education and certifications" tone="sheet">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="reveal">
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="mt-5 space-y-4">
            {education.map((e) => (
              <li key={e.school} className="sheet flex items-start gap-4 bg-paper p-5">
                <span className="flex h-12 w-20 shrink-0 items-center justify-center">
                  {e.logo && (
                    <img
                      src={LOGOS[e.logo].src}
                      width={LOGOS[e.logo].w}
                      height={LOGOS[e.logo].h}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="max-h-12 w-auto max-w-full"
                    />
                  )}
                </span>
                <div>
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-graphite">{e.school}</p>
                  <p className="mt-1 text-[0.9375rem] text-graphite">
                    {e.period}
                    <span className="block">{e.note}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h3 className="text-xl font-semibold">Certifications</h3>
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 py-4">
                <span>
                  <span className="block font-medium">{c.name}</span>
                  <span className="text-[0.9375rem] text-graphite">{c.issuer}</span>
                </span>
                <span className="tabular-nums text-graphite">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ink py-20 text-sheet sm:py-28"
    >
      <div className="page">
        <div className="reveal max-w-2xl">
          <h2 id="contact-title" className="section-title">
            Contact
          </h2>
          <p className="mt-5 max-w-lg text-xl leading-relaxed text-[#D5DEE6]">{contact.text}</p>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-8 bg-marker text-ink hover:bg-[#FFE873] focus-visible:outline-marker"
          >
            <Linkedin size={18} aria-hidden="true" />
            Message me on LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={profile.cv}
            download
            className="btn mt-3 ml-0 border border-white/30 text-sheet hover:bg-white/10 focus-visible:outline-marker sm:ml-3 sm:mt-8"
          >
            <Download size={18} aria-hidden="true" />
            Download CV (PDF)
          </a>
          <ul className="mt-10 space-y-4 text-lg">
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 underline decoration-white/30 underline-offset-4 hover:decoration-marker focus-visible:outline-marker"
              >
                <Linkedin size={20} aria-hidden="true" />
                linkedin.com/in/arfionrizkidiotama
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-[#D5DEE6]">
              <MapPin size={20} aria-hidden="true" />
              {profile.location}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink py-8 text-[0.9375rem] text-[#B9C6D2]">
      <div className="page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
        </p>
        <a
          href="#top"
          className="underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-marker"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
