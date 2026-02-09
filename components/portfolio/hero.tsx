import { Github, Mail, MapPin, Phone } from "lucide-react"

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col justify-center px-6 pt-20">
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-4 font-mono text-sm text-primary md:text-base">
          Hi, my name is
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-7xl">
          Nhean Panha.
        </h1>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-muted-foreground sm:text-4xl md:text-6xl">
          I build things for the web.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A passionate full-stack software developer from Cambodia, specializing in
          building scalable web applications with modern technologies like React,
          ASP.NET Core, Node.js, and more.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary" />
            Toul Kouk, Phnom Penh
          </span>
          <span className="flex items-center gap-1.5">
            <Phone className="h-4 w-4 text-primary" />
            +885 978 211 204
          </span>
          <a href="mailto:nheanpanha12629@gmail.com" className="flex items-center gap-1.5 transition-colors hover:text-primary">
            <Mail className="h-4 w-4 text-primary" />
            nheanpanha12629@gmail.com
          </a>
        </div>

        <div className="mt-10 flex items-center gap-5">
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
          href="#experience"
          className="mt-12 inline-block rounded border border-primary px-7 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
        >
          View My Work
        </a>
      </div>
    </section>
  )
}
