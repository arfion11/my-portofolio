import { skills, skillsFeatured } from '../../content';

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-console py-20 text-[#E6ECF2] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#DCE4EC_1px,transparent_1px),linear-gradient(90deg,#DCE4EC_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="page relative">
        <div className="reveal max-w-2xl">
          <h2 id="skills-title" className="section-title text-white">
            Skills
          </h2>
          <p className="mt-4 text-lg text-[#B9C7D4]">
            What I test web and mobile apps with, from automation to AI.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {skillsFeatured.map((f) => (
            <li
              key={f.name}
              className="reveal relative overflow-hidden rounded-2xl border border-white/15 bg-[#243444] p-4 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.8)] transition-colors before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-marker hover:border-white/30 sm:p-5"
            >
              <p className="font-display text-lg font-semibold text-white sm:text-xl">{f.name}</p>
              <p className="mt-2 text-sm leading-snug text-[#C9D5E0] sm:text-[0.9375rem]">
                {f.line}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="reveal">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#6FD49B]" />
                {g.group}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="inline-flex min-h-[34px] items-center rounded-lg border border-white/20 bg-white/[0.08] px-3 text-[0.9375rem] text-white transition-colors hover:border-white/40 hover:bg-white/[0.14]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
