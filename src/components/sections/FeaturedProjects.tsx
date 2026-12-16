import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Newspaper, X, Maximize2 } from "lucide-react";
import { featuredProjects, type FeaturedProject, type Screenshot } from "@/lib/featured-projects";
import { responsiveImage } from "@/lib/image";

export function FeaturedProjects() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
        Featured <em className="text-primary">Projects</em>
      </h2>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <Feature key={project.title} project={project} number={i + 1} />
        ))}
      </div>
    </div>
  );
}

function Feature({ project: p, number }: { project: FeaturedProject; number: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const Icon = p.link === "Google Play Store" ? Newspaper : BookOpen;
  const screens = p.screenshots.filter((s) => !s.dashboard);
  const dashboards = p.screenshots.filter((s) => s.dashboard);
  const titleId = "study-" + number;
  const live = (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
    >
      {p.link}
      <ArrowUpRight size={16} aria-hidden />
    </a>
  );
  const stack = (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {p.stack.map((t) => (
        <li key={t} className="rounded-full border border-foreground/20 px-3 py-1 text-xs">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-border bg-card p-6 motion-safe:transition-shadow hover:shadow-soft sm:p-9">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span aria-hidden className="flex items-center gap-3 text-primary">
          <Icon size={26} /> <span className="font-display text-xl italic">0{number}</span>
        </span>
        <span className="flex items-center gap-2 text-xs font-medium">
          <span className="size-2 rounded-full bg-primary" />
          {p.status}
        </span>
      </div>
      {screens[0] && <Preview shot={screens[0]} primary />}
      <p className="text-xs font-medium uppercase tracking-widest text-foreground/75">
        {p.category}
      </p>
      <h3 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">{p.title}</h3>
      <p className="mt-4 mb-6 flex-1 leading-relaxed text-foreground/80">{p.overview}</p>
      {stack}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6">
        <button
          aria-haspopup="dialog"
          aria-label={"View Project — " + p.title}
          className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
          onClick={() => {
            dialog.current?.showModal();
            dialog.current?.scrollTo(0, 0);
          }}
        >
          View Project <ArrowRight size={16} aria-hidden />
        </button>
        {live}
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby={titleId}
        className="m-auto max-h-[88dvh] w-[92vw] max-w-3xl overscroll-contain rounded-3xl bg-background text-foreground backdrop:bg-black/60"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-background px-5 py-3 sm:px-9">
          <h2 id={titleId} className="font-display text-2xl">
            {p.title}
          </h2>
          <button
            aria-label="Close case study"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-card"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="space-y-6 p-5 leading-relaxed sm:p-9">
          <p className="text-lg">{p.overview}</p>
          {stack}
          <Gallery title="Product screenshots" shots={screens} />
          {(
            [
              ["The problem", p.problem],
              ["Project objective", p.objective],
              ["My role", p.responsibilities],
              ["Interface design", p.interface],
              ["Technical challenge and solution", p.challenge],
            ] as const
          ).map(
            ([title, body]) =>
              body && (
                <section key={title}>
                  <h3 className="mb-2 font-display text-xl">{title}</h3>
                  <p className="text-foreground/80">{body}</p>
                </section>
              ),
          )}
          <section>
            <h3 className="mb-2 font-display text-xl">Key features</h3>
            <ul className="list-disc space-y-1 pl-5 marker:text-primary">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <Gallery title="Dashboards" shots={dashboards} />
          {live}
        </div>
      </dialog>
    </article>
  );
}

function Gallery({ title, shots }: { title: string; shots: Screenshot[] }) {
  if (!shots.length) return null;
  return (
    <section>
      <h3 className="mb-4 font-display text-xl">{title}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-4">
        {shots.map((s) => (
          <Preview key={s.src} shot={s} />
        ))}
      </div>
    </section>
  );
}

function Preview({ shot, primary = false }: { shot: Screenshot; primary?: boolean }) {
  const zoom = useRef<HTMLDialogElement>(null);

  const [actualSize, setActualSize] = useState(false);
  const browser = shot.device === "browser";
  const phone = shot.device === "phone";
  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label={"Expand " + shot.alt}
        onClick={() => {
          zoom.current?.showModal();
          zoom.current?.scrollTo(0, 0);
        }}
        className={
          primary
            ? "relative mb-8 flex h-96 w-full items-center justify-center rounded-2xl bg-background p-3"
            : "flex min-w-0 items-center justify-center"
        }
      >
        <span
          className={
            browser
              ? "block w-full max-w-xl overflow-hidden rounded-lg border border-border bg-card shadow-soft"
              : phone
                ? "block max-w-44 overflow-hidden rounded-[1.5rem] border-[5px] border-zinc-900 shadow-soft"
                : "block max-w-52"
          }
        >
          {browser && (
            <span aria-hidden className="block px-3 text-left text-sm tracking-widest">
              &bull;&bull;&bull;
            </span>
          )}
          <img
            {...responsiveImage(
              shot.thumbnail ?? shot.src,
              browser ? [480, 720, 960] : [shot.width],
              browser ? "(min-width:640px) 560px, 90vw" : "176px",
            )}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            className={
              browser
                ? "aspect-[16/10] max-h-80 w-full object-cover object-top"
                : "h-auto max-h-[21rem] w-auto object-contain"
            }
          />
        </span>
        {primary && (
          <span
            aria-hidden
            className="absolute right-2 bottom-2 rounded-full bg-card p-2 shadow-soft"
          >
            <Maximize2 size={16} />
          </span>
        )}
      </button>
      <dialog
        data-lenis-prevent
        ref={zoom}
        onClose={() => setActualSize(false)}
        aria-label={shot.alt}
        className="m-auto max-h-[95dvh] max-w-[96vw] overscroll-contain rounded-xl bg-background text-foreground backdrop:bg-black/80"
      >
        <div className="sticky top-0 left-0 flex w-full items-center justify-end gap-3 bg-background px-2">
          {browser && (
            <button className="min-h-11 px-3 text-sm" onClick={() => setActualSize(!actualSize)}>
              {actualSize ? "Fit width" : "Actual size"}
            </button>
          )}
          <button
            className="grid size-11 place-items-center rounded-full bg-card"
            aria-label="Close screenshot"
            onClick={() => zoom.current?.close()}
          >
            <X />
          </button>
        </div>
        <img
          src={shot.src}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          alt={shot.alt}
          className={
            browser
              ? actualSize
                ? "h-auto max-w-none"
                : "h-auto w-[min(96vw,76rem)] max-w-full"
              : "mx-auto h-auto max-h-[85dvh] w-[min(90vw,22rem)] object-contain"
          }
        />
      </dialog>
    </>
  );
}
