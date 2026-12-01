import Link from "next/link";

import { Photo } from "@/components/photography/Photo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { photoSeries } from "@/data/photography";
import { photoNode } from "@/lib/seo";
import { cn } from "@/lib/utils";

const series = photoSeries.find((s) => s.slug === "portraits");

/**
 * The approved portraits, shown on the page itself. Image search ranks pictures it can see on a page,
 * next to text that names who is in them; a photo that only appears in structured data or a sitemap
 * rarely shows up for a search on the name.
 */
export function Portraits({ pagePath }: { pagePath: string }) {
  if (!series) return null;
  const photos = series.photos.filter((p) => p.portrait);

  return (
    <Section
      id="portraits"
      index="09"
      label="Photos"
      title="Photos of me."
      titleClassName="!text-[clamp(1.6rem,2.6vw,2.1rem)]"
      intro={series.story[0]}
    >
      <JsonLd data={{ "@context": "https://schema.org", "@graph": photos.map((p) => photoNode(p, pagePath)) }} />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        {photos.map((photo) => (
          <figure key={photo.slug} id={photo.slug}>
            <div className="relative aspect-[4/5] overflow-hidden border-b border-line-strong bg-bg-elev">
              {photo.cutout ? (
                <div aria-hidden className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_75%)]" />
              ) : null}
              <Photo
                photo={photo}
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 92vw"
                className={cn("absolute inset-0 h-full w-full", photo.cutout ? "object-contain object-bottom" : "object-cover")}
              />
            </div>
            <figcaption className="mt-4">
              <p className="text-[0.95rem] leading-snug text-fg">{photo.caption}</p>
              <p className="label mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <a href={photo.src} className="link-u inline-flex items-center gap-1 hover:text-fg">
                  Full size <Icon name="arrow-up-right" size={12} />
                </a>
                <span>
                  {photo.width}×{photo.height}
                </span>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-10 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
        Please credit them as &ldquo;Anish Seth&rdquo; and read the{" "}
        <Link href="/image-license" className="link-u text-fg">
          image license
        </Link>{" "}
        before using one.
      </p>
    </Section>
  );
}
