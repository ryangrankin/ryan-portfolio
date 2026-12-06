
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} | Ryan Rankin`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  const sections = [
    { id: "background", label: "Project background" },
    { id: "contributions", label: "My contributions" },
    { id: "features", label: "Key features" },
    { id: "development", label: "Development process" },
    { id: "outcome", label: "Project outcome" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 md:px-10">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-border py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-sm font-semibold text-white">
            RR
          </div>
          <span className="font-semibold">Ryan Rankin</span>
        </Link>

        <Link
          href="/#work"
          className="flex items-center gap-2 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft size={16} />
          All projects
        </Link>
      </nav>

      {/* Project introduction */}
      <section className="py-12 md:py-20">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
          {project.category}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          {project.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:opacity-90"
              >
                {link.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Project details */}
      <div className="grid gap-8 rounded-2xl border border-border bg-white p-6 sm:grid-cols-2 md:p-8">

        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">
            My role
          </p>
          <p className="font-medium">{project.role}</p>
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">
            Project type
          </p>
          <p className="font-medium">
            {project.projectType}
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">
            Status
          </p>
          <p className="font-medium">{project.status}</p>
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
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
      </div>

      {/* Main project screenshot */}
      <div
        style={{ backgroundColor: project.color }}
        className="relative my-8 aspect-[16/10] overflow-hidden rounded-2xl p-6 md:p-12"
      >
        <div className="relative h-full w-full">
          <Image
            src={project.image}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 1100px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Case study */}
      <div className="grid gap-12 py-12 md:grid-cols-[200px_1fr]">

        {/* Sidebar navigation */}
        <aside className="hidden md:block">
          <div className="sticky top-10">
            <p className="mb-5 text-xs font-semibold uppercase tracking-wider">
              Case study
            </p>

            <nav className="flex flex-col gap-4">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-muted transition hover:text-accent"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main case study content */}
        <div className="space-y-12">

          {/* Background */}
          <section id="background">
            <h2 className="text-2xl font-semibold tracking-tight">
              Project background
            </h2>

            <p className="mt-5 leading-relaxed text-muted">
              {project.background}
            </p>
          </section>

          {/* Contributions */}
          <section
            id="contributions"
            className="border-t border-border pt-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight">
              My contributions
            </h2>

            <div className="mt-6 space-y-3">
              {project.contributions.map((contribution) => (
                <div
                  key={contribution}
                  className="flex items-start gap-4 rounded-xl border border-border bg-white p-4"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-background text-accent">
                    <Check size={15} />
                  </div>

                  <p className="text-sm leading-relaxed text-muted">
                    {contribution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section
            id="features"
            className="border-t border-border pt-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight">
              Key features
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-border bg-white p-5"
                >
                  <p className="text-sm font-medium">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Development */}
          <section
            id="development"
            className="border-t border-border pt-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight">
              Development process
            </h2>

            <p className="mt-5 leading-relaxed text-muted">
              {project.development}
            </p>
          </section>

          {/* Outcome */}
          <section
            id="outcome"
            className="border-t border-border pt-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight">
              Project outcome
            </h2>

            <p className="mt-5 leading-relaxed text-muted">
              {project.outcome}
            </p>
          </section>

        </div>
      </div>

      {/* Other projects */}
      <section className="border-t border-border py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            Other projects
          </h2>

          <Link
            href="/#work"
            className="text-sm font-medium text-accent"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              href={`/projects/${other.slug}`}
              className="group overflow-hidden rounded-xl border border-border bg-white transition hover:shadow-md"
            >
              <div
                style={{ backgroundColor: other.color }}
                className="relative aspect-[16/9] p-6"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={other.image}
                    alt={`${other.title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, 550px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-xs text-muted">
                    {other.category}
                  </p>

                  <h3 className="mt-2 font-semibold">
                    {other.title}
                  </h3>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-accent"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-border py-8 text-sm text-muted">
        <Link
          href="/#work"
          className="flex items-center gap-2 hover:text-accent"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        <span>Ryan Rankin</span>
      </footer>

    </main>
  );
}
