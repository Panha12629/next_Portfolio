export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
          About Me
          <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
        </h2>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            {"I'm"} <strong className="text-foreground">Nhean Panha</strong>, a dedicated
            IT Programmer and Full-Stack Developer from Siem Reap, Cambodia. Currently
            pursuing a Web Development major at{" "}
            <span className="text-primary">Passerelles Numeriques Cambodia (PNC)</span>,
            with plans to continue a {"Bachelor's"} degree at UP in mid-2026.
          </p>
          <p>
            I have hands-on experience developing complex backend systems,
            RESTful APIs, and modern frontend dashboards for real-world products
            including School Management Systems and POS platforms. I thrive on
            building scalable, secure, and user-friendly solutions.
          </p>
          <p>
            Beyond coding, I enjoy playing sports, listening to music, and
            continuously learning modern web technologies to stay at the
            forefront of the industry.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 text-sm text-muted-foreground sm:grid-cols-3">
          {[
            "Full Name: Panha Nhean",
            "Gender: Male",
            "Nationality: Khmer",
            "DOB: 02/11/2004",
            "Place of Birth: Siem Reap",
            "Marital Status: Single",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2">
              <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
