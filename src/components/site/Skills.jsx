import { useState } from 'react';
import { Check } from 'lucide-react';
import { skills, skillsOther, skillFilters } from '../../content';

// Skills as a filterable board: pick a place and the tools used there light up.
export default function Skills() {
  const [place, setPlace] = useState(skillFilters[0].id);
  const filter = skillFilters.find((f) => f.id === place);
  const isUsed = (item) => !filter.match || filter.match.some((m) => item.at.includes(m));
  const count = skills.reduce((n, g) => n + g.items.filter(isUsed).length, 0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-console py-20 text-[#E6ECF2] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <div className="page relative">
        <div className="reveal max-w-2xl">
          <h2 id="skills-title" className="section-title text-white">
            Skills
          </h2>
          <p className="mt-4 text-lg text-[#B9C7D4]">
            Pick a place to see which tools I used there.
          </p>
        </div>

        <div
          className="reveal mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Show tools used at"
        >
          {skillFilters.map((f) => {
            const on = f.id === place;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPlace(f.id)}
                className={`min-h-[40px] rounded-full border px-4 text-[0.9375rem] font-medium transition-colors ${
                  on
                    ? 'border-marker bg-marker text-ink'
                    : 'border-white/20 text-[#E6ECF2] hover:border-white/50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-[0.9375rem] text-[#B9C7D4]" aria-live="polite">
          {filter.match ? (
            <>
              <span className="font-semibold text-white">{count} tools</span> used {filter.phrase}
              {filter.detail && <> ({filter.detail})</>}
            </>
          ) : (
            <>
              <span className="font-semibold text-white">{count} tools</span> across three roles,
              two projects and a certificate
            </>
          )}
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="reveal">
              <h3 className="text-[0.9375rem] font-semibold text-[#B9C7D4]">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => {
                  const used = isUsed(it);
                  const lit = used && filter.match;
                  return (
                    <li
                      key={it.name}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 text-[0.9375rem] transition-[opacity,background-color,border-color] duration-200 ${
                        lit
                          ? 'border-[#6FD49B]/60 bg-[#6FD49B]/15 text-white'
                          : used
                            ? 'border-white/20 text-[#E6ECF2]'
                            : 'border-white/10 text-[#E6ECF2] opacity-35'
                      }`}
                    >
                      {lit && <Check size={15} aria-hidden="true" className="text-[#8FE0B0]" />}
                      {it.name}
                      {it.note && <span className="text-[#B9C7D4]">({it.note})</span>}
                      {lit && <span className="sr-only">, used {filter.phrase}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="reveal">
            <h3 className="text-[0.9375rem] font-semibold text-[#B9C7D4]">Also worked with</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skillsOther.map((s) => (
                <li
                  key={s}
                  className={`inline-flex min-h-[34px] items-center rounded-lg border border-dashed px-3 text-[0.9375rem] transition-opacity duration-200 ${
                    filter.match ? 'border-white/10 opacity-35' : 'border-white/20'
                  }`}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
