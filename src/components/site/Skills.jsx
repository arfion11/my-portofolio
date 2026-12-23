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
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px]"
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
              className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors sm:p-5 hover:border-white/25"
            >
              <p className="font-display text-lg font-semibold text-white sm:text-xl">{f.name}</p>
              <p className="mt-2 text-sm leading-snug text-[#B9C7D4] sm:text-[0.9375rem]">
                {f.line}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="reveal">
              <h3 className="text-[0.9375rem] font-semibold text-[#B9C7D4]">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="inline-flex min-h-[34px] items-center rounded-lg border border-white/15 px-3 text-[0.9375rem]"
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
