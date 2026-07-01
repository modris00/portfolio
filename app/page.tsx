import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { ProjectCard } from '@/components/ui/project-card';

const projects = [
  {
    title: 'Design Systems Studio',
    description: 'A scalable UI system for product teams to ship consistent experiences across web surfaces.',
    tags: ['Next.js', 'Tailwind', 'Storybook'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Insight Analytics',
    description: 'A calm dashboard experience for exploring data trends with thoughtful interactions and fast loads.',
    tags: ['React', 'TypeScript', 'Charts'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Northstar Commerce',
    description: 'A premium storefront focused on editorial storytelling, clear navigation, and conversion.',
    tags: ['Vue', 'CSS', 'Ecommerce'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
];

const skills = [
  ['Frontend', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  ['Design', 'UI Systems', 'Responsive Design', 'Accessibility', 'Figma'],
  ['Workflow', 'Git', 'Vercel', 'Performance', 'Testing'],
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.08),_transparent_40%),linear-gradient(180deg,_#fdfdfb_0%,_#f7f4ee_100%)] text-stone-800">
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="text-sm font-semibold tracking-[0.28em] text-stone-700 uppercase">
            MOHAMMED
          </a>
          <nav className="hidden items-center gap-7 text-sm text-stone-600 md:flex">
            <a href="#about" className="transition hover:text-stone-900">About</a>
            <a href="#projects" className="transition hover:text-stone-900">Projects</a>
            <a href="#skills" className="transition hover:text-stone-900">Skills</a>
            <a href="#contact" className="transition hover:text-stone-900">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:py-24 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">Frontend Developer</p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Building calm, polished web experiences with clarity and intent.
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            I design and build thoughtful interfaces for modern products, blending clean code with refined visual systems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="#contact">Contact</Link>
            </Button>
          </div>
        </div>
        <div className="rounded-[2rem] border border-stone-200/80 bg-white/80 p-8 shadow-[0_25px_70px_-35px_rgba(15,23,42,0.35)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-stone-500">Currently focused on</p>
          <ul className="mt-5 space-y-3 text-sm text-stone-700">
            <li>• Crafting product interfaces that feel effortless</li>
            <li>• Building scalable design systems and component libraries</li>
            <li>• Shipping thoughtful experiences with attention to detail</li>
          </ul>
        </div>
      </section>

      <Section id="about" eyebrow="About" title="Thoughtful interface design, grounded in product clarity." description="I’m a frontend developer who values calm visual language, strong UX, and maintainable code. My work focuses on creating polished digital experiences that feel premium without being noisy.">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-stone-200/80 bg-white/80 p-8 shadow-sm">
            <p className="text-lg leading-8 text-stone-600">
              I enjoy turning complex product ideas into interfaces that feel simple, refined, and intuitive. From early wireframes to polished UI, I care deeply about structure, pacing, and attention to detail.
            </p>
          </div>
          <div className="rounded-3xl border border-stone-200/80 bg-stone-900 p-8 text-stone-100 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-300">Core strengths</p>
            <div className="mt-5 space-y-3 text-sm text-stone-300">
              <p>• UI engineering with React, Next.js, and TypeScript</p>
              <p>• Design systems and reusable component architecture</p>
              <p>• Performance-minded web experiences and accessibility</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected work with a quiet, premium feel." description="A concise collection of recent builds focused on clarity, detail, and modern product aesthetics.">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="A balanced mix of product thinking and frontend craft." description="The toolkit I use to build responsive, elegant, and dependable user experiences.">
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map(([category, ...items]) => (
            <div key={category} className="rounded-3xl border border-stone-200/80 bg-white/80 p-7 shadow-sm">
              <h3 className="text-lg font-semibold text-stone-900">{category}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm text-stone-600">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let’s build something polished and lasting." description="Open to freelance collaborations, full-time opportunities, and thoughtful product work.">
        <div className="rounded-[2rem] border border-stone-200/80 bg-white/80 p-8 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg text-stone-700">Email</p>
              <a href="mailto:hello@mohammed.dev" className="mt-2 text-xl font-semibold text-stone-900 transition hover:text-sky-700">
                hello@mohammed.dev
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://github.com" className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 transition hover:border-sky-600 hover:text-sky-700">
                GitHub
              </a>
              <a href="https://linkedin.com" className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 transition hover:border-sky-600 hover:text-sky-700">
                LinkedIn
              </a>
              <a href="https://dribbble.com" className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 transition hover:border-sky-600 hover:text-sky-700">
                Dribbble
              </a>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
