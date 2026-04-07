import profile from "../../assets/Profile.json";

type ExperienceEntry = {
  company: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
  extra_context?: string;
};

type ExperienceStage = {
  title: string;
  subtitle: string;
  entries: ExperienceEntry[];
};

const experience = (profile as { experience: ExperienceEntry[] }).experience || [];

const parseStartYear = (dates: string) => {
  const match = dates.match(/\d{4}/g);
  return match ? Number(match[0]) : 0;
};

const sortExperience = [...experience].sort((a, b) => {
  const startA = parseStartYear(a.dates);
  const startB = parseStartYear(b.dates);
  if (startA !== startB) return startB - startA;
  return b.dates.localeCompare(a.dates);
});

const stageTitle = (year: number) => {
  if (year >= 2024) return "2024 — 2025";
  if (year === 2023) return "2023 — 2024";
  if (year >= 2021) return "2021 — 2023";
  return "Earlier";
};

const stages: ExperienceStage[] = [
  {
    title: "2024 — 2025",
    subtitle: "Recent AI, cloud, and platform delivery roles",
    entries: sortExperience.filter((entry) => stageTitle(parseStartYear(entry.dates)) === "2024 — 2025"),
  },
  {
    title: "2023 — 2024",
    subtitle: "University and operations support roles",
    entries: sortExperience.filter((entry) => stageTitle(parseStartYear(entry.dates)) === "2023 — 2024"),
  },
  {
    title: "2021 — 2023",
    subtitle: "Full stack engineering and software delivery",
    entries: sortExperience.filter((entry) => stageTitle(parseStartYear(entry.dates)) === "2021 — 2023"),
  },
  {
    title: "Earlier",
    subtitle: "Foundational internship experience",
    entries: sortExperience.filter((entry) => stageTitle(parseStartYear(entry.dates)) === "Earlier"),
  },
].filter((stage) => stage.entries.length > 0);

export default function WorkExperience() {
  return (
    <section className="py-10 md:py-16 px-4 md:px-0 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-md uppercase tracking-[2em] text-emerald-400">Work Experience</p>
      </div>

      <div className="grid gap-12">
        {stages.map((stage) => (
          <div key={stage.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
            <div className="grid gap-8 md:grid-cols-[260px_1fr] p-6 md:p-8">
              <div className="relative">
                <div className="sticky top-28 space-y-4">
                  <p className="text-sm uppercase tracking-[0.28em] text-emerald-400">{stage.title}</p>
                  <h3 className="text-2xl font-semibold text-white">{stage.subtitle}</h3>
                </div>
              </div>

              <div className="relative">
                <div className="space-y-10 pl-12 md:pl-16">
                  {stage.entries.map((entry) => (
                    <div key={`${entry.company}-${entry.role}-${entry.dates}`} className="relative grid gap-4 md:grid-cols-[180px_1fr]">
                      <div className="relative">
                        <div className="absolute left-[-1.875rem] top-2 hidden h-5 w-5 rounded-full border-2 border-emerald-400 bg-black/90 md:block" />
                        <div className="absolute left-[-1.875rem] top-8 hidden h-full w-0.5 bg-emerald-400/30 md:block" />
                        <div className="space-y-2">
                          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{entry.dates}</p>
                          <p className="text-sm font-semibold text-gray-200">{entry.company}</p>
                        </div>
                      </div>

                      <article className="rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h4 className="text-2xl font-semibold text-white">{entry.role}</h4>
                            <p className="mt-1 text-sm text-gray-300">{entry.location}</p>
                          </div>
                          {entry.extra_context ? (
                            <div className="mt-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100 sm:mt-0">
                              {entry.extra_context}
                            </div>
                          ) : null}
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          {entry.bullets.length > 0 ? (
                            entry.bullets.map((bullet) => (
                              <div key={bullet} className="rounded-2xl bg-white/5 p-4 text-sm leading-6 text-gray-200">
                                <p className="font-medium text-emerald-200">• {bullet}</p>
                              </div>
                            ))
                          ) : (
                            <p className="rounded-2xl bg-white/5 p-4 text-sm leading-6 text-gray-400">
                              
                            </p>
                          )}
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
