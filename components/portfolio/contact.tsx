import { Github, Mail, MapPin, Phone } from "lucide-react"

const references = [
  {
    name: "Mr. Rady Y",
    role: "Web Coordinator at PNC",
    phone: "012 251 803",
    email: "rady.y@passerellesnumeriques.org",
  },
  {
    name: "Mr. Sokhom Hean",
    role: "English & Professional Life Coordinator at PNC",
    phone: "012 298 253",
    email: "sokhom.hean@passerellesnumeriques.org",
  },
]

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">

        <h2 className="mt-4 text-3xl font-bold text-foreground md:text-5xl">Get In Touch</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {"I'm"} currently looking for new opportunities. Whether you have a
          question or just want to say hi, {"I'll"} try my best to get back to you!
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 text-sm text-muted-foreground">
          <a href="mailto:nheanpanha12629@gmail.com" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Mail className="h-4 w-4 text-primary" />
            nheanpanha12629@gmail.com
          </a>
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            +885 978 211 204
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            Toul Kouk, Phnom Penh, Cambodia
          </span>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5">
          <a
            href="https://github.com/Panha12629"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="mailto:nheanpanha12629@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <a
          href="mailto:nheanpanha12629@gmail.com"
          className="mt-10 inline-block rounded border border-primary px-8 py-4 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
        >
          Say Hello
        </a>
      </div>

      {/* References */}
      <div className="mx-auto mt-20 max-w-2xl">
        <h3 className="text-center font-mono text-sm font-bold uppercase tracking-wider text-primary">
          References
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {references.map((ref) => (
            <div key={ref.name} className="rounded-lg border border-border p-5 text-center transition-colors hover:border-primary/30">
              <p className="font-semibold text-foreground">{ref.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{ref.role}</p>
              <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                <p className="flex items-center justify-center gap-1.5">
                  <Phone className="h-3 w-3 text-primary" />
                  {ref.phone}
                </p>
                <p className="flex items-center justify-center gap-1.5 break-all">
                  <Mail className="h-3 w-3 flex-shrink-0 text-primary" />
                  {ref.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
