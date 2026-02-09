const skillCategories = [
  {
    title: "Languages & Frameworks",
    items: [
      "HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "Java (basic)", "C#",
      "React", "Vue.js", "Nuxt.js (basic)", "Node.js", "Laravel", "ASP.NET Core",
      "Bootstrap 5", "Tailwind CSS",
    ],
  },
  {
    title: "Databases & Backend",
    items: [
      "MySQL", "PostgreSQL", "Firebase", "Entity Framework Core", "OOP",
    ],
  },
  {
    title: "Dev Tools & Platforms",
    items: [
      "Git", "GitHub", "Jira", "Linux", "AWS", "Figma", "Vercel",
      "Swagger", "Postman", "Power BI",
    ],
  },
  {
    title: "Soft Skills",
    items: [
      "Problem Solving", "Task Management", "Time Management",
      "Teamwork", "Adaptability", "Responsibility", "Critical Thinking",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">

          Skills
          <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="rounded-lg border border-border p-6 transition-colors hover:border-primary/30">
              <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-primary">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-border p-6">
          <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-primary">
            Languages
          </h3>
          <div className="flex flex-wrap gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-foreground">Khmer</span>
              <div className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[100%] rounded-full bg-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Native</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-foreground">English</span>
              <div className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[90%] rounded-full bg-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Professional</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
