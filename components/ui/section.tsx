type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{title}</h2>
          {description ? <p className="mt-4 text-lg leading-8 text-stone-600">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
