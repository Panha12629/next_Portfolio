import { GraduationCap } from "lucide-react"

const educationItems = [
  {
    period: "2024 - 2026",
    school: "Passerelles Numeriques Cambodia (PNC)",
    degree: "Associate Degree",
    major: "Web Development",
  },
  {
    period: "Mid-2026 (Planned)",
    school: "University of Puthisastra (UP)",
    degree: "Bachelor's Degree",
    major: "Continuing Education",
  },
  {
    period: "2020 - 2023",
    school: "Hun Sen Prasat Bakong High School",
    degree: "High School Diploma",
    major: "",
  },
]

export function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
          Education
          <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
        </h2>

        <div className="mt-10 space-y-8">
          {educationItems.map((edu) => (
            <div
              key={edu.school}
              className="group flex gap-4 rounded-lg p-5 transition-all hover:bg-secondary/50"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-sm text-muted-foreground">{edu.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {edu.school}
                </h3>
                <p className="text-sm text-primary">{edu.degree}</p>
                {edu.major && (
                  <p className="mt-1 text-sm text-muted-foreground">{edu.major}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
