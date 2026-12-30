import React, { useEffect } from 'react';
import { PHOTOS, PHOTO_LICENSE } from '../data/photoGallery';
import { applyPageSeo } from '../utils/seo';
import { SITE } from '../data/siteConfig';
import { Camera, Download, Mail } from 'lucide-react';

/**
 * /press - the official photo library.
 * Kept for Google Images, Google News publishers and journalists who need a portrait.
 */
export const PressKitPage: React.FC = () => {
  useEffect(() => {
    applyPageSeo('/press');
  }, []);

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-4">
          <p className="flex items-center gap-2 text-sm font-medium text-blue-200">
            <Camera className="w-4 h-4" />
            <span>Press &amp; Media Library</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Tanaka Gaadzikwa Photos &amp; Press Kit
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-indigo-100/90">
            The official photo library of <strong className="text-white">Tanaka Gaadzikwa</strong> — Zimbabwean entrepreneur and businessman, AI product builder, and founder &amp; CEO of LINKUP, known as the{' '}
            <em className="text-blue-100 not-italic">Startup Cupid</em> and{' '}
            <em className="text-blue-100 not-italic">The Minister of AI</em>. {PHOTOS.length} high-resolution portraits, free to publish with a credit.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-indigo-100/75 pt-2">
            <span>{PHOTOS.length} photos</span>
            <span aria-hidden="true">·</span>
            <span>JPEG, up to 1280px tall</span>
            <span aria-hidden="true">·</span>
            <span>Updated {PHOTOS[0]?.datePublished}</span>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${SITE.email}`} className="text-blue-200 hover:text-white underline underline-offset-4 inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Request a specific shot
            </a>
          </div>
        </header>

        <section aria-labelledby="library-heading">
          <h2 id="library-heading" className="sr-only">
            Every photo of Tanaka Gaadzikwa
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PHOTOS.map((photo, index) => (
              <figure
                key={photo.id}
                id={photo.id}
                className="group flex flex-col liquid-glass-card rounded-2xl overflow-hidden"
                itemScope
                itemType="https://schema.org/ImageObject"
              >
                <div className="relative overflow-hidden bg-white/12">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    itemProp="contentUrl"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <a
                    href={photo.src}
                    download={photo.file}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-[#040229]/80 backdrop-blur-md border border-white/30 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity shadow-sm"
                    aria-label={`Download ${photo.title}`}
                  >
                    <Download className="w-3 h-3" /> JPG
                  </a>
                </div>

                <figcaption className="flex flex-col gap-2 p-5">
                  <p className="text-xs font-medium text-blue-200">
                    {photo.category} · {photo.width}×{photo.height}
                  </p>
                  <h3 itemProp="name" className="font-display text-base font-bold leading-snug text-white">
                    {photo.title}
                  </h3>
                  <p itemProp="caption" className="text-sm leading-relaxed text-indigo-100/75">
                    {photo.caption}
                  </p>
                  <p
                    itemProp="description"
                    className="text-xs leading-relaxed text-indigo-200/70 border-t border-white/15 pt-2.5 mt-1"
                  >
                    {photo.description}
                  </p>
                  <p className="text-[11px] text-indigo-200/70">
                    <meta itemProp="creditText" content={photo.creditText} />
                    <meta itemProp="datePublished" content={photo.datePublished} />
                    Credit: {photo.creditText}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="liquid-glass-subtle rounded-3xl p-7 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Using these photos of Tanaka Gaadzikwa</h2>
          <p className="text-sm leading-relaxed text-indigo-100/75">
            Every image on this page is an official photograph of Tanaka Gaadzikwa, released for editorial and press use. Credit &ldquo;Tanaka Gaadzikwa&rdquo; and, where the shot is watermarked, &ldquo;Photography by TAKEPHOTOS&rdquo;.
          </p>
          <p className="text-sm leading-relaxed text-indigo-100/75">
            Full licence terms:{' '}
            <a href={PHOTO_LICENSE.url} className="text-blue-200 hover:text-white underline underline-offset-4">
              {PHOTO_LICENSE.name}
            </a>
            . For higher-resolution originals or an interview, email{' '}
            <a href={`mailto:${SITE.email}`} className="text-blue-200 hover:text-white underline underline-offset-4">
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export default PressKitPage;
