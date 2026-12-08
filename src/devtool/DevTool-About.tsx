import Image from "next/image";
import { projectMeta, projectSections } from "./devtool-kit.config";

export default function DevToolKitAbout() {
  const {
    about,
    whyBuilt,
    projectGoal,
    features,
    platforms,
    techStack,
    development,
    closing,
  } = projectSections;

  return (
    <main className="min-h-screen bg-white px-5 py-20 text-gray-900 dark:bg-black dark:text-gray-100">
      <div className="mx-auto w-full max-w-5xl">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:border-blue-900/30 dark:from-black dark:via-black dark:to-blue-950/30">
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl dark:bg-blue-500/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-500/10" />

          {/* Logo */}
          <div className="absolute left-4 top-4 z-20 sm:left-6 sm:top-6 lg:left-8 lg:top-2">
            <div className="flex h-14 w-14 items-center justify-center">
              <Image
                src="https://res.cloudinary.com/dyefyrszz/image/upload/v1796744236/logo_pynoan.png"
                alt="DevToolKit logo"
                width={56}
                height={56}
                sizes="56px"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative grid items-center gap-6 px-5 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:pb-10 lg:pt-10">
            {/* Application Preview */}
            <div className="relative order-1 flex min-h-[220px] items-center justify-center sm:min-h-[300px] lg:order-2 lg:min-h-[380px]">
              <Image
                src="https://res.cloudinary.com/dyefyrszz/image/upload/v1796744142/extension_zghogq.png"
                alt="DevToolKit Chrome extension preview"
                width={1200}
                height={800}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto max-h-[420px] w-full object-contain"
              />
            </div>

            {/* Project Information */}
            <header className="relative order-2 flex flex-col items-start lg:order-1">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                {projectMeta.category}
              </p>

              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                {projectMeta.title}
              </h1>

              <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
                {projectMeta.tagline}
              </p>

              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                {projectMeta.status}
              </p>
            </header>
          </div>
        </section>

        {/* About */}
        <section className="py-10">
          <h2 className="text-xl font-bold">{about.title}</h2>

          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {/* Why I Built It */}
        <section className="border-y border-gray-200 py-10 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <whyBuilt.icon size={22} className="text-blue-600" />
            <h2 className="text-xl font-bold">{whyBuilt.title}</h2>
          </div>

          {whyBuilt.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {/* Project Goal */}
        <section className="py-10">
          <div className="flex items-center gap-3">
            <projectGoal.icon size={22} className="text-blue-600" />
            <h2 className="text-xl font-bold">{projectGoal.title}</h2>
          </div>

          {projectGoal.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {/* Features */}
        <section className="border-y border-gray-200 py-10 dark:border-gray-800">
          <h2 className="text-xl font-bold">{features.title}</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {features.items.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-gray-100 p-5 dark:border-gray-800"
              >
                <Icon size={22} className="text-blue-600" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Platform Availability */}
        <section className="py-10">
          <div className="flex items-center gap-3">
            <platforms.icon size={22} className="text-blue-600" />
            <h2 className="text-xl font-bold">{platforms.title}</h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {platforms.items.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-gray-100 p-5 dark:border-gray-800"
              >
                <Icon size={22} className="text-blue-600" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack */}
        <section className="border-y border-gray-200 py-10 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <techStack.icon size={22} className="text-blue-600" />
            <h2 className="text-xl font-bold">{techStack.title}</h2>
          </div>

          <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {techStack.items.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
              >
                <h3 className="text-sm font-semibold">{tech.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Development Highlights */}
        <section className="border-b border-gray-200 py-10 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <development.icon size={22} className="text-blue-600" />
            <h2 className="text-xl font-bold">{development.title}</h2>
          </div>

          <ul className="mt-5 space-y-3">
            {development.items.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-6 text-gray-600 dark:text-gray-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        {/* Closing */}
        <section className="py-10">
          <h2 className="text-xl font-bold">{closing.title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            {closing.description}
          </p>
        </section>

        {/* Project Links */}
        <section className="border-t border-gray-200 py-10 dark:border-gray-800">
          <h2 className="text-xl font-bold">Explore DevToolKit</h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            Explore the live application or browse the source code on GitHub.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={projectMeta.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Live Application
            </a>

            <a
              href={projectMeta.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-900"
            >
              GitHub Repository
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-6 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          Designed and developed by {projectMeta.author}.
        </footer>
      </div>
    </main>
  );
}
