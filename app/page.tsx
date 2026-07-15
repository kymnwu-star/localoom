"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import hwangnyeongsanNightHero from "./assets/hwangnyeongsan-night-hero-hq.png";
import ibaguStairs from "./assets/ibagu-stairs.jpeg";
import { categories, collections, editions, events, exploreItems, type Locale } from "@/lib/content";

const copy = {
  ko: {
    nav: ["Home", "Edition", "Explore", "About"],
    heroKicker: "local editorial archive",
    tagline: "부산을 가장 부산답게 만나는 방법",
    today: "오늘의 Edition",
    latest: "최신 Edition",
    past: "지난 Edition",
    read: "Read Edition",
    explore: "Explore",
    exploreIntro: "도시를 소비하지 않고, 도시가 남긴 결을 따라 분류합니다.",
    events: "Events",
    eventsIntro: "부산의 주요 행사를 월별로 조용히 기록합니다.",
    collections: "Collections",
    collectionsIntro: "반복해서 보이는 도시의 장면을 하나의 주제로 묶습니다.",
    quote: "Quote",
    location: "Location",
    related: "Related Places",
    about: "About",
    mission: "Localoom은 부산을 관광지가 아닌 살아 있는 문장으로 기록합니다.",
    vision:
      "우리는 골목, 사람, 공간, 브랜드, 행사를 천천히 읽히는 에디토리얼 아카이브로 엮어 부산의 다음 기억을 만듭니다.",
    philosophy:
      "광고성 콘텐츠보다 직접 취재한 목소리를, 빠른 추천보다 오래 남는 맥락을, 화려한 기능보다 조용한 브랜드 경험을 우선합니다."
  },
  en: {
    nav: ["Home", "Edition", "Explore", "About"],
    heroKicker: "local editorial archive",
    tagline: "The most Busan way to meet Busan.",
    today: "Today's Edition",
    latest: "Latest Edition",
    past: "Previous Editions",
    read: "Read Edition",
    explore: "Explore",
    exploreIntro: "A quiet taxonomy of the city, organized by texture rather than transaction.",
    events: "Events",
    eventsIntro: "A monthly record of meaningful gatherings across Busan.",
    collections: "Collections",
    collectionsIntro: "Recurring city scenes gathered into slow, thematic archives.",
    quote: "Quote",
    location: "Location",
    related: "Related Places",
    about: "About",
    mission: "Localoom records Busan as a living sentence, not a tourist product.",
    vision:
      "We edit alleys, people, spaces, brands, and events into an editorial archive that creates the city's next memory.",
    philosophy:
      "We choose reported voices over advertising, lasting context over quick recommendations, and quiet brand experience over loud features."
  },
  es: {
    nav: ["Home", "Edition", "Explore", "About"],
    heroKicker: "archivo editorial local",
    tagline: "La forma mas Busan de encontrarse con Busan.",
    today: "Edicion de hoy",
    latest: "Ultima Edicion",
    past: "Ediciones anteriores",
    read: "Leer Edicion",
    explore: "Explore",
    exploreIntro: "Una taxonomia tranquila de la ciudad, organizada por textura antes que por consumo.",
    events: "Events",
    eventsIntro: "Un registro mensual de encuentros significativos en Busan.",
    collections: "Collections",
    collectionsIntro: "Escenas recurrentes de la ciudad reunidas en archivos tematicos lentos.",
    quote: "Cita",
    location: "Ubicacion",
    related: "Lugares relacionados",
    about: "About",
    mission: "Localoom registra Busan como una frase viva, no como un producto turistico.",
    vision:
      "Editamos callejones, personas, espacios, marcas y eventos en un archivo editorial que crea la proxima memoria de la ciudad.",
    philosophy:
      "Elegimos voces investigadas antes que publicidad, contexto duradero antes que recomendaciones rapidas, y una experiencia de marca silenciosa antes que funciones ruidosas."
  }
};

const nextLocale: Record<Locale, Locale> = {
  ko: "en",
  en: "es",
  es: "ko"
};

const languageLabel: Record<Locale, string> = {
  ko: "ENG",
  en: "ESP",
  es: "KOR"
};

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ko");
  const [activeCategory, setActiveCategory] = useState("Place");
  const t = copy[locale];
  const latest = editions[0];
  const previous = useMemo(() => editions.slice(1), []);
  const activeExploreItems = exploreItems[activeCategory] ?? [];

  return (
    <main className="min-h-screen px-4 py-4 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[12px] bg-paper shadow-paper ring-1 ring-black/5">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ink/10 bg-paper/88 px-5 py-4 backdrop-blur md:px-8">
          <a href="#home" className="font-inter text-lg font-semibold tracking-normal">
            localoom
          </a>
          <div className="flex items-center gap-4">
            <nav className="hidden gap-6 text-sm text-ink/70 md:flex">
              {t.nav.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-accent">
                  {item}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setLocale((current) => nextLocale[current])}
              className="rounded-full border border-ink/20 px-3 py-1.5 font-inter text-xs font-medium transition hover:border-accent hover:text-accent"
              aria-label="Toggle language"
            >
              {languageLabel[locale]}
            </button>
          </div>
        </header>

        <section id="home" className="relative flex min-h-[calc(100svh-96px)] flex-col justify-end px-5 pb-10 pt-16 md:px-8 lg:px-12">
          <p className="absolute left-5 top-16 font-inter text-xs uppercase tracking-[0.24em] text-accent md:left-8 lg:left-12">
            {t.heroKicker}
          </p>
          <div className="w-full">
            <p className="sr-only">
              {t.heroKicker}
            </p>
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-[12px]">
              <Image
                src={hwangnyeongsanNightHero}
                alt="황령산에서 바라본 부산 야경"
                fill
                sizes="(min-width: 1024px) 640px, 92vw"
                className="object-cover opacity-90 saturate-[0.86] contrast-[0.94] brightness-[1.04]"
              />
              <h1 className="absolute bottom-5 left-5 max-w-full whitespace-nowrap font-inter text-[clamp(1.3rem,5.04vw,3.528rem)] font-semibold leading-[1.08] tracking-normal text-paper md:bottom-7 md:left-7">
                Busan, beyond the guidebook.
              </h1>
            </div>
          </div>
          <div className="mt-14 grid gap-8 border-t border-ink/10 pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-xl leading-8 text-ink/78 md:text-2xl md:leading-9">{t.tagline}</p>
            <a
              href="#edition"
              className="inline-flex w-fit items-center rounded-full bg-ink px-5 py-3 font-inter text-sm font-medium text-paper transition hover:bg-accent"
            >
              {t.today}
            </a>
          </div>
        </section>

        <section id="edition" className="border-t border-ink/10 px-5 py-14 md:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="text-2xl font-semibold md:text-3xl">{t.latest}</h2>
            <span className="font-inter text-sm text-accent">{latest.category}</span>
          </div>
          <article className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] lg:aspect-[5/6]">
              <Image
                src={ibaguStairs}
                alt="부산 이바구길로 올라가는 계단"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                priority
                className="object-cover grayscale-[18%]"
              />
            </div>
            <div className="flex flex-col justify-between gap-10">
              <div>
                <p className="mb-5 font-inter text-sm text-ink/52">{latest.location}</p>
                <h3 className="max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
                  {latest.title[locale]}
                </h3>
                <p className="mt-6 text-xl leading-8 text-ink/74">{latest.dek[locale]}</p>
                <p className="mt-10 max-w-xl text-base leading-8 text-ink/72">{latest.excerpt[locale]}</p>
              </div>
              <div className="border-l-2 border-accent pl-5">
                <p className="mb-2 font-inter text-xs uppercase tracking-[0.18em] text-accent">{t.quote}</p>
                <blockquote className="text-xl leading-8 text-ink/82">“{latest.quote[locale]}”</blockquote>
              </div>
              <a href={`#${latest.id}`} className="font-inter text-sm font-semibold text-accent">
                {t.read}
              </a>
            </div>
          </article>

          <div className="mt-20 border-t border-ink/10 pt-10">
            <h2 className="mb-8 text-2xl font-semibold">{t.past}</h2>
            <div className="grid gap-10 md:grid-cols-2">
              {previous.map((edition) => (
                <article key={edition.id} id={edition.id} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
                    <Image
                      src={edition.image}
                      alt={edition.title[locale]}
                      fill
                      sizes="(min-width: 768px) 44vw, 100vw"
                      className="object-cover grayscale-[20%] transition duration-500 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-5">
                    <div className="mb-4 flex items-center justify-between font-inter text-xs text-ink/50">
                      <span>{edition.category}</span>
                      <span>{edition.location}</span>
                    </div>
                    <h3 className="text-2xl font-semibold leading-snug">{edition.title[locale]}</h3>
                    <p className="mt-3 leading-7 text-ink/70">{edition.excerpt[locale]}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {edition.relatedPlaces.map((place) => (
                        <span key={place} className="rounded-full border border-ink/12 px-3 py-1 font-inter text-xs text-ink/55">
                          {place}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="explore" className="border-t border-ink/10 px-5 py-14 md:px-8 lg:px-12 lg:py-20">
          <SectionIntro title={t.explore} body={t.exploreIntro} />
          <div className="grid grid-cols-3 gap-[1mm] rounded-[12px]">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`min-h-20 rounded-[12px] border border-ink/10 bg-paper p-4 text-left transition hover:bg-white md:min-h-24 md:p-6 ${
                  activeCategory === category ? "text-accent" : "text-ink"
                }`}
              >
                <span className="font-inter text-sm font-medium">{category}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 border-t border-ink/10 pt-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h3 className="font-inter text-sm font-semibold text-accent">{activeCategory}</h3>
              <p className="font-inter text-xs text-ink/45">2 records</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {activeExploreItems.map((item) => (
                <article key={item.id} className="rounded-[12px] border border-ink/10 bg-white/42 p-5">
                  <p className="font-inter text-xs text-ink/48">{item.neighborhood}</p>
                  <h4 className="mt-4 text-xl font-semibold leading-snug">{item.title[locale]}</h4>
                  <p className="mt-3 leading-7 text-ink/68">{item.description[locale]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="events" className="border-t border-ink/10 px-5 py-14 md:px-8 lg:px-12 lg:py-20">
          <SectionIntro title={t.events} body={t.eventsIntro} />
          <div className="grid gap-4 md:grid-cols-3">
            {events.map((event) => (
              <article key={event.id} className="rounded-[12px] border border-ink/10 bg-white/48 p-5">
                <p className="font-inter text-5xl font-semibold text-accent">{event.month}</p>
                <div className="mt-10">
                  <p className="font-inter text-xs text-ink/52">{event.period} · {event.place}</p>
                  <h3 className="mt-3 text-xl font-semibold">{event.title[locale]}</h3>
                  <p className="mt-3 leading-7 text-ink/68">{event.description[locale]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="collections" className="border-t border-ink/10 px-5 py-14 md:px-8 lg:px-12 lg:py-20">
          <SectionIntro title={t.collections} body={t.collectionsIntro} />
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {collections.map((collection, index) => (
              <article key={collection.id} className="border-t border-ink/12 pt-5">
                <p className="font-inter text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-2xl font-semibold">{collection.title[locale]}</h3>
                <p className="mt-3 leading-7 text-ink/68">{collection.description[locale]}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-ink/10 px-5 py-14 md:px-8 lg:px-12 lg:py-20">
          <SectionIntro title={t.about} body={t.mission} />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["Mission", t.mission],
              ["Vision", t.vision],
              ["Philosophy", t.philosophy]
            ].map(([label, body]) => (
              <article key={label} className="border-t border-ink/12 pt-5">
                <p className="font-inter text-xs uppercase tracking-[0.18em] text-accent">{label}</p>
                <p className="mt-4 leading-8 text-ink/72">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-ink/10 px-5 py-8 font-inter text-sm text-ink/48 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
          <p>localoom</p>
          <p>Busan, beyond the guidebook.</p>
        </footer>
      </div>
    </main>
  );
}

function SectionIntro({ title, body }: { title: string; body: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="text-3xl font-semibold md:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-ink/68">{body}</p>
    </div>
  );
}
