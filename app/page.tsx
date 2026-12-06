
import {
  ArrowUpRight,
  MessagesSquare,
  Users,
  HeartHandshake,
  RefreshCw,
  Globe,
  LayoutDashboard,
  GraduationCap,
  Library,
  Database,
  Wrench,
  Mail,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "./projects";


export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 md:px-10">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-border py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-sm font-semibold text-white">
            RR
          </div>
          <span className="font-semibold">
            Ryan Rankin
          </span>
        </Link>

        <div className="flex items-center gap-5 text-sm text-muted md:gap-8">
          <a href="#work" className="hover:text-accent">
            Work
          </a>
          <a href="#about" className="hover:text-accent">
            About
          </a>
          <a href="#contact" className="hover:text-accent">
            Contact
          </a>
        </div>
      </nav>

      {/* Introduction */}
      <section className="grid items-center gap-10 py-16 md:grid-cols-[1fr_220px] md:py-24">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Software Developer · Honolulu, HI
          </p>

          <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
            Ryan Rankin
          </h1>

          <p className="mt-4 text-xl text-muted">
            Computer Science & American Studies
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            I am a fourth year student at the University of Hawaiʻi
            at Mānoa, currently working towards my B.S. in Information
            & Computer Sciences, and my B.A. in American Studies.
            I do freelance and affordable development of custom web
            applications, educational platforms, and digital resources
            for organizations!
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              View my work
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium transition hover:bg-[#fff5f8]"
            >
              Get in touch
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

                {/* Profile photo */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-2xl border border-border bg-[#f3dce5] shadow-sm">
          <Image
            src="/ryan.png"
            alt="Ryan Rankin"
            fill
            sizes="260px"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* Availability */}

      {/* Availability */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-white px-5 py-4">
        <div className="flex items-center gap-3 text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-muted">
            Available for Spring 2027 projects
          </span>
        </div>

        <a
          href="#contact"
          className="flex items-center gap-2 text-sm font-medium text-accent"
        >
          Contact me
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Services */}
      <section
        id="services"
        className="border-t border-border py-16 md:py-20"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          What I can build for you
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Affordable, custom development for small businesses,
          educational institutions, nonprofits, and community
          organizations.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Globe,
              title: "Custom websites",
              description:
                "Professional, responsive websites tailored to your organization, audience, and goals.",
            },
            {
              icon: LayoutDashboard,
              title: "Web applications",
              description:
                "Custom dashboards, scheduling tools, submission systems, and internal management platforms.",
            },
            {
              icon: GraduationCap,
              title: "Educational platforms",
              description:
                "Interactive learning experiences, educational resources, and student-facing applications.",
            },
            {
              icon: Library,
              title: "Digital resources & archives",
              description:
                "Interactive timelines, digital collections, research websites, and community resources.",
            },
            {
              icon: Database,
              title: "Database & backend development",
              description:
                "User accounts, secure data storage, administrative tools, and content management.",
            },
            {
              icon: Wrench,
              title: "Existing website improvements",
              description:
                "New features, interface improvements, bug fixes, and updates to existing applications.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-background text-accent">
                <service.icon size={25} strokeWidth={1.6} />
              </div>

              <h3 className="text-lg font-semibold">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-white p-6 md:flex-row md:items-center md:p-8">
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Have an idea but aren&apos;t sure what you need
            technically? I&apos;m happy to discuss your project
            and explore possible solutions together.
          </p>

          <a
            href="#contact"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            Let&apos;s discuss your project
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>


      {/* Selected work */}
      <section id="work" className="py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Selected projects
            </h2>

            <p className="mt-2 text-sm text-muted">
              Independent, collaborative, and academic work.
            </p>
          </div>

          <span className="text-sm text-muted">
            {projects.length} projects
          </span>
        </div>

        {/* Project grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.slug}
              className={`group block overflow-hidden rounded-2xl
                border border-border bg-white transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                focus-visible:outline-2 focus-visible:outline-offset-4
                focus-visible:outline-accent
                ${project.featured ? "md:col-span-2" : ""}`}
            >

              {/* Project screenshot */}
              <div
                style={{ backgroundColor: project.color }}
                className={`relative flex items-center justify-center
                  overflow-hidden p-6 md:p-10
                  ${project.featured
                    ? "aspect-[21/9]"
                    : "aspect-[16/10]"}`}
              >
                <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                  <Image
                    src={project.image}
                    alt={`${project.title} application screenshot`}
                    fill
                    sizes={
                      project.featured
                        ? "(max-width: 768px) 100vw, 1100px"
                        : "(max-width: 768px) 100vw, 550px"
                    }
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Project information */}
              <div className="p-6 md:p-8">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-muted">
                  {project.category}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {project.title}
                  </h3>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-accent transition group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <p className="mt-5 text-xs font-medium">
                  {project.role}
                </p>

                {/* Technology tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-background px-3 py-1.5 text-xs font-medium text-accent"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

     
      {/* About Me */}
      <section
        id="about"
        className="border-t border-border py-16 md:py-20"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          About me
        </h2>

        <div className="mt-8 grid items-start gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="space-y-5 leading-relaxed text-muted">
              <p>
                I am currently studying at the University of
                Hawaiʻi at Mānoa, pursuing degrees in both
                Information & Computer Sciences and American
                Studies.
              </p>

              <p>
                My interests extend beyond software development
                into education, cultural studies, technology
                ethics, and the ways technology influences
                everyday life. I particularly enjoy projects
                that allow me to combine these interests.
              </p>

              <p>
                Outside of my coursework, I enjoy developing
                independent projects, exploring new technologies,
                and working with people whose backgrounds and
                perspectives differ from my own.
              </p>
            </div>

            <h3 className="mb-4 mt-8 text-sm font-semibold">
              Areas of interest
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "Educational technology",
                "Digital humanities",
                "Technology ethics",
                "UI/UX design",
                "Software development",
              ].map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-accent"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
              Education
            </p>

            <h3 className="text-xl font-semibold">
              University of Hawaiʻi at Mānoa
            </h3>

            <p className="mt-2 text-sm text-muted">
              Honolulu, Hawaiʻi
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs text-muted">
                  Bachelor of Science
                </p>
                <p className="mt-1 font-medium">
                  Information & Computer Sciences
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">
                  Bachelor of Arts
                </p>
                <p className="mt-1 font-medium">
                  American Studies
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs text-muted">
                Expected graduation
              </p>
              <p className="mt-1 text-sm font-medium">
                Summer 2027
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* How I Work */}
      <section
        id="approach"
        className="border-t border-border py-16 md:py-20"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          How I work
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          My approach to development is centered around
          people, communication, and collaboration.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: MessagesSquare,
              title: "Clear communication",
              description:
                "Making technical concepts approachable, listening to others, and keeping everyone involved throughout development.",
            },
            {
              icon: Users,
              title: "Collaborative development",
              description:
                "Working alongside people from different technical, academic, and professional backgrounds.",
            },
            {
              icon: HeartHandshake,
              title: "Human-centered design",
              description:
                "Understanding the people behind a project and developing solutions around their actual needs.",
            },
            {
              icon: RefreshCw,
              title: "Adaptability",
              description:
                "Welcoming feedback, learning from others, and adjusting solutions as project requirements evolve.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-background text-accent">
                <item.icon size={25} strokeWidth={1.6} />
              </div>

              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* Contact */}
      <section
        id="contact"
        className="border-t border-border py-16 md:py-20"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Get in touch
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          I&apos;m currently open to freelance development projects,
          collaborations, and post-graduation opportunities.
          Whether you have a specific project in mind or are
          just exploring ideas, I&apos;d love to hear from you.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-background text-accent">
              <Mail size={24} strokeWidth={1.6} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted">
                Email
              </p>

              <a
                href="mailto:ryanrankinvt@gmail.com"
                className="mt-1 block break-all font-medium transition hover:text-accent"
              >
                ryanrankinvt@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:ryanrankinvt@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              <Mail size={17} />
              Email me
            </a>

            <a
              href="https://www.linkedin.com/in/ryan-rankin-3722b5252"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium transition hover:bg-background"
            >
              LinkedIn
              <ArrowUpRight size={17} />
            </a>
            <a
            href="https://github.com/ryangrankin"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-3 text-sm transition hover:bg-[#fff5f8]"
          >
            <ArrowUpRight size={18} />
            Github - See my Source Code!
          </a>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-border py-6 text-sm text-muted">
        <span>© 2026 Ryan Rankin</span>
        <span>Honolulu, Hawaiʻi</span>
      </footer>

    </main>
  );
}
