type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
};

export function ProjectCard({ title, description, tags, image }: Project) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-stone-200/80 bg-white/80 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.15)] backdrop-blur transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(15,23,42,0.2)]">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-semibold text-stone-900">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-600">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
