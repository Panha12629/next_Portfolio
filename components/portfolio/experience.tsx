const experiences = [
  {
    period: "2025 - Present",
    title: "Software Developer",
    company: "Assura Solution Co., Ltd",
    project: "School Management System",
    bullets: [
      "Developed scalable and secure RESTful APIs using ASP.NET Core with PostgreSQL.",
      "Implemented authentication and role-based access control (RBAC) for Students, Teachers, Staff, Parents, and Admins.",
      "Built core backend modules including user management, academics, attendance, leave, library, transportation, and timetabling.",
      "Designed and optimized database schemas using Entity Framework Core.",
      "Developed frontend dashboards using React, integrating with backend APIs.",
      "Conducted API documentation and testing with Swagger, following Agile and Git workflows.",
    ],
    tech: ["C#", "ASP.NET Core", "PostgreSQL", "Entity Framework Core", "React", "Swagger", "Git"],
  },
  {
    period: "2025 - 2026",
    title: "Backend Developer / QA",
    company: "Assura Solution Co., Ltd",
    project: "POS System",
    bullets: [
      "Developed RESTful APIs using C# (.NET Core) and Entity Framework Core with PostgreSQL for a scalable POS system.",
      "Implemented authentication, role-based access, and multi-user support.",
      "Built core modules: products, variants, inventory, sales, orders, payments, customers, promotions.",
      "Generated Excel/PDF reports using QuestPDF, PDFSharp, iText7, and OpenXML.",
    ],
    tech: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "Swagger", "Postman", "Git"],
  },
  {
    period: "2025 - 2026",
    title: "Full Stack Developer",
    company: "Virtual Company 1",
    project: "POS System & E-Commerce Website (Salon)",
    bullets: [
      "Designed responsive UI/UX for desktop and mobile using Figma.",
      "Built frontend using HTML, CSS, Bootstrap 5, and JavaScript.",
      "Developed backend using PHP (MVC architecture) with JWT authentication.",
      "Implemented POS modules for staff, inventory, and sales management.",
    ],
    tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript", "PHP", "JWT", "Laravel"],
  },
  {
    period: "2025 - 2026",
    title: "Full Stack Developer | Data Analyst",
    company: "Virtual Company 2",
    project: "Anajak Travel Platform",
    bullets: [
      "Developed a full-featured travel website covering 25 provinces in Cambodia.",
      "Built frontend using Vue.js and Tailwind CSS; backend with Node.js and MySQL.",
      "Collaborated in a team using Git and Jira, following Figma designs.",
      "Tested REST APIs using Postman to ensure reliability and functionality.",
    ],
    tech: ["Node.js", "Vue.js", "MySQL", "Tailwind CSS", "Figma", "Git", "Jira"],
  },
  {
    period: "2026 - Present",
    title: "Web Developer",
    company: "Sysadmin KH Solutions",
    project: "IT Support Service",
    bullets: [
      "Built a responsive and user-friendly website using WordPress.",
      "Customized themes, layouts, plugins, and functionalities to meet client requirements.",
      "Ensured SEO-friendly and mobile-responsive design.",
      "Managed website deployment, hosting, and maintenance.",
    ],
    tech: ["WordPress", "PHP", "HTML", "CSS", "JavaScript", "MySQL"],
  },
  {
    period: "2024 - 2025",
    title: "Full Stack Developer | Team Leader",
    company: "PNC JavaScript Project",
    project: "Inventory Management System",
    bullets: [
      "Designed responsive UI/UX in Figma and translated designs into functional web pages.",
      "Implemented Firebase as the backend for real-time data storage and management.",
      "Developed authentication features using Firebase Authentication.",
      "Built dynamic inventory features including product CRUD, stock tracking, and import/export.",
      "Coordinated team collaboration and progress tracking.",
    ],
    tech: ["JavaScript", "HTML", "CSS", "Figma", "Firebase"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
          <span className="font-mono text-lg text-primary md:text-xl">02.</span>
          Experience
          <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
        </h2>

        <div className="mt-10 space-y-12">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.project}`}
              className="group relative grid gap-4 rounded-lg p-5 transition-all hover:bg-secondary/50 sm:grid-cols-[160px_1fr]"
            >
              <div className="text-sm font-mono text-muted-foreground whitespace-nowrap">
                {exp.period}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {exp.title}
                </h3>
                <p className="text-sm text-primary">{exp.company}</p>
                <p className="mt-1 text-xs font-mono text-muted-foreground">{exp.project}</p>
                <ul className="mt-3 space-y-1.5">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-2 block h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
