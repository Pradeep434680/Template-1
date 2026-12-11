import { Children, isValidElement, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Flower2 } from "lucide-react";
import { previewTheme } from "@/config/themes";
import { weddingUrl } from "@/config/site";
import { wedding } from "@/config/wedding";
import { ClosingActions, Experience } from "@/components/experience";
import { Film, Reels } from "@/components/media";
import { StaticPhoto } from "@/components/static-photo";
import { ChapterLink, PlaybackProvider } from "@/components/playback";
import { BookLauncher, DeferredAlbum, SlideshowLauncher } from "@/components/viewers";
import { createBook, defaultFeatures } from "@/config/experience";
import type { Photo, StorySection, WeddingEvent, WeddingFeatures } from "@/types/wedding";

function StorySequence({ children, order }: { children: ReactNode; order?: StorySection[] }) {
  if (!order?.length) return children;
  const priority = (node: ReactNode) => {
    if (!isValidElement<{ "data-story-section"?: StorySection }>(node)) return order.length;
    const section = node.props["data-story-section"];
    const index = section ? order.indexOf(section) : -1;
    return index < 0 ? order.length : index;
  };
  return Children.toArray(children).sort((a, b) => priority(a) - priority(b));
}

function Ornament() {
  return <div className="ornament" aria-hidden><Flower2 size={21} strokeWidth={1.25} /></div>;
}

function Frame({ photo, mobile, mobilePosition, className = "", eager = false, sizes }: {
  photo: Photo; mobile?: Photo; mobilePosition?: string; className?: string; eager?: boolean; sizes?: string;
}) {
  return <div className={`frame ${className}`}><StaticPhoto photo={photo} mobile={mobile} mobilePosition={mobilePosition} eager={eager} sizes={sizes} /></div>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`editorial-reveal ${className}`}>{children}</div>;
}

function Petals({ effect = "petals" }: { effect?: string }) {
  return <div className={`petals effect-${effect}`} aria-hidden>{Array.from({ length: 8 }, (_, index) => <i key={index} style={{
    "--left": `${8 + index * 12}%`, "--delay": `${index * -1.7}s`, "--duration": `${12 + index % 4}s`,
  } as CSSProperties} />)}</div>;
}

function Chapter({ event, number, features }: { event: WeddingEvent; number: number; features: WeddingFeatures }) {
  const decoration = features.decorativeAnimations ? (event.decoration ?? "none") : "none";
  const featured = event.layout === "video" && features.cinematicVideos ? event.videos?.[0] : undefined;
  return <section data-composition={event.composition ?? "duet"} className={`chapter layout-${event.layout} decoration-${decoration} transition-${event.transition ?? "rise"}`}
    id={event.id} aria-labelledby={`${event.id}-title`} style={{
      "--chapter-bg": event.colors.background, "--chapter-ink": event.colors.ink, "--chapter-accent": event.colors.accent,
    } as CSSProperties}>
    {["petals", "gold", "sparkles"].includes(decoration) && <Petals effect={decoration} />}
    <div className="wrap">
      <Reveal className="chapter-lead">
        <div className="chapter-copy">
          <Ornament />
          <p className="eyebrow">Chapter {String(number).padStart(2, "0")} · {event.date}{event.time ? ` · ${event.time}` : ""}</p>
          <h2 id={`${event.id}-title`}>{event.title}</h2>
          <p className="script">{event.subtitle}</p>
          <p className="section-text">{event.description}</p>
          {event.quote && <blockquote className="chapter-quote script">{event.quote}</blockquote>}
        </div>
        {featured ? <Film video={featured} style="wide" /> : <Frame photo={event.cover} className="chapter-cover" sizes="(max-width: 760px) 100vw, 1100px" />}
      </Reveal>
      {event.photos.length > 0 && <div className="chapter-photos cinematic-photos">
        {event.photos.map((photo, index) => <figure key={`${photo.src}-${index}`}>
          <Frame photo={photo} sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 380px" />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>)}
      </div>}
      {features.promises && event.promises?.length ? <div className="promises">
        <Ornament /><h3>Seven Steps, One Lifetime</h3>
        <p>Our personal reflections on the seven steps.</p>
        <ol>{event.promises.map(promise => <li key={promise.title}><details><summary>{promise.title}</summary><p>{promise.text}</p>{promise.photo && <Frame className="promise-image" photo={promise.photo} sizes="200px" />}</details></li>)}</ol>
      </div> : null}
      {features.cinematicVideos && event.videos?.some(video => video.id !== featured?.id) && <div className="film-grid chapter-films">{event.videos.filter(video => video.id !== featured?.id).map(video => <Film key={video.id} video={video} />)}</div>}
    </div>
  </section>;
}

export default function Home() {
  const { couple, cover, date, location, tagline, ceremonies, family, timeline, memories } = wedding;
  const names: [string, string] = [couple.groom.firstName, couple.bride.firstName];
  const enabled = ceremonies.filter(ceremony => ceremony.enabled).sort((a, b) => a.order - b.order);
  const theme = previewTheme(wedding.theme);
  const features = { ...defaultFeatures, ...wedding.features };
  const publicUrl = weddingUrl(wedding);
  const desktopHero = wedding.hero?.desktop ?? cover;
  const bookPages = features.digitalFlipbook ? createBook(wedding, enabled) : [];
  const slideshow = wedding.slideshow ?? {};
  const slides = features.cinematicSlideshow ? slideshow.slides ?? [{ photo: cover, title: wedding.title }, ...enabled.map(event => ({ photo: event.cover, title: event.title }))] : [];
  const chapters = enabled.map(event => ({ id: event.id, title: event.title, song: event.music?.[0]?.src }));
  const diary = wedding.diary ?? [];
  const films = [...new Map([...enabled.flatMap(event => event.videos ?? []), ...(wedding.featuredVideos ?? [])].map(video => [video.id, video])).values()];
  const album = [
    ...(wedding.featuredPhotos?.length ? [{ id: "featured", title: "Featured", photos: wedding.featuredPhotos }] : []),
    { id: "couple", title: "The couple", photos: couple.photos },
    ...enabled.map(event => ({ id: event.id, title: event.title, photos: [event.cover, ...event.photos] })),
    { id: "family", title: "Family & friends", photos: family.map(member => member.photo) },
  ];
  const songs = features.backgroundMusic ? [...new Map([...wedding.songs, ...enabled.flatMap(event => event.music ?? []), ...(slideshow.song ? [slideshow.song] : [])].map(song => [song.src, song])).values()] : [];

  return <div className="book" data-theme={theme.id ?? "royal"} data-divider={theme.divider ?? "double"} data-photo-style={theme.photoStyle ?? "edge"} data-animation={wedding.animationLevel ?? theme.animationLevel ?? "standard"} data-opening-animation={features.openingAnimation} style={{
    "--paper": theme.paper, "--ink": theme.ink, "--accent": theme.accent, "--gold": theme.gold,
    "--cream": theme.cream, "--rose": theme.rose, "--gold-border": theme.border, "--display": theme.display,
    "--script": theme.script, "--body": theme.body, "--frame-radius": theme.radius, "--paper-shadow": theme.shadow,
  } as CSSProperties}>
    <PlaybackProvider songs={songs} chapters={chapters} automatic={features.ceremonyMusic} progress={features.chapterProgress} storageKey={`wedding-audio:${wedding.title}:${date}`}>
    <Experience cover={cover} initials={couple.initials} names={names} subtitle={wedding.subtitle} date={date} location={location} hasMusic={Boolean(songs.length)} chapters={chapters} features={{ ...features, digitalFlipbook: bookPages.length > 0 }} openingStyle={wedding.openingStyle ?? theme.openingStyle ?? "fold"}>
      <main id="beginning">
        <section className="hero" aria-labelledby="hero-title">
          <Frame photo={{ ...desktopHero, position: wedding.hero?.desktopPosition ?? desktopHero.position }}
            mobile={wedding.hero?.mobile} mobilePosition={wedding.hero?.mobilePosition} className="hero-image" sizes="(max-width: 760px) 115vw, 100vw" eager={!features.opening} />
          <div className="hero-inset" aria-hidden />
          {features.decorativeAnimations && <Petals />}
          <div className="hero-copy">
            <p className="hero-monogram">{couple.initials}</p>
            <p className="eyebrow">{date} <span>·</span> {location}</p>
            <h1 id="hero-title">{names[0]} <em>&amp;</em> {names[1]}</h1>
            <p className="hero-subtitle">{wedding.subtitle}</p>
            <p className="hero-tagline">{tagline}</p>
            <a className="hero-scroll" href="#welcome" aria-label="Scroll to the welcome message"><ArrowDown size={20} /></a>
          </div>
        </section>

        <StorySequence order={wedding.sectionOrder}>
        <section data-story-section="welcome" className="welcome" id="welcome" aria-label="Welcome">
          <Reveal><Ornament /><p className="script">{wedding.welcome}</p></Reveal>
        </section>

        <section data-story-section="couple" className="wrap couple section-space" id="couple">
          <Reveal className="section-heading text-balance"><p className="eyebrow">Meet the couple</p><h2>The two of us</h2><Ornament /></Reveal>
          <div className="portraits">
            {[couple.bride, couple.groom].map(person => <article key={person.name}>
              <Frame photo={person.portrait} className="portrait-frame" sizes="(max-width: 600px) 85vw, 460px" />
              <h3>{person.name}</h3><p>{person.introduction}</p>
            </article>)}
          </div>
          {couple.photos[0] && <figure className="couple-wide">
            <Frame photo={couple.photos[0]} className="wide-photo" />
            {couple.photos[0].caption && <figcaption>{couple.photos[0].caption}</figcaption>}
          </figure>}
        </section>

        {features.weddingTimeline && <section data-story-section="timeline" className="story section-space" id="story">
          <div className="wrap">
            <Reveal className="section-heading text-balance"><p className="eyebrow">How we found each other</p><h2>Our story</h2><p className="section-text">{couple.story}</p></Reveal>
            <ol className="timeline">
              {timeline.map(event => <li key={event.title}>
                <Frame photo={event.photo} sizes="(max-width: 700px) 90vw, 440px" />
                <div><p className="eyebrow">{event.date}</p><h3>{event.title}</h3><p className="section-text">{event.description}</p></div>
              </li>)}
              {enabled.map((event, index) => <li key={event.id}>
                <Frame photo={event.cover} sizes="(max-width: 700px) 90vw, 440px" />
                <div><p className="eyebrow">Chapter {index + 1} · {event.date}{event.time ? ` · ${event.time}` : ""}</p>
                  <h3><ChapterLink id={event.id}>{event.title} <ArrowUpRight size={18} /></ChapterLink></h3><p className="section-text">{event.description}</p></div>
              </li>)}
            </ol>
          </div>
        </section>}

        {enabled.length > 0 && <div data-story-section="ceremonies">
          <section className="wrap section-space" id="chapters">
            <Reveal className="section-heading text-balance"><Ornament /><h2>The Chapters of Our Forever</h2></Reveal>
            <div className="chapter-index">
              {enabled.map((event, index) => <a key={event.id} href={`#${event.id}`} className="chapter-link">
                <Frame photo={event.cover} sizes="(max-width: 650px) 50vw, 380px" />
                <div>
                  <p className="eyebrow">Chapter {String(index + 1).padStart(2, "0")} <span>·</span> {event.date}</p>
                  <h3>{event.title}<ArrowUpRight size={19} /></h3>
                  <p>{event.subtitle}</p>
                </div>
              </a>)}
            </div>
          </section>
          {enabled.map((event, index) => <Chapter key={event.id} event={event} number={index + 1} features={features} />)}
        </div>}

        {(family.length > 0 || memories.length > 0) && <section data-story-section="family" className="family section-space" id="family">
          <div className="wrap">
            <Reveal className="section-heading text-balance"><Ornament /><h2>The People Who Made Our Day Beautiful</h2></Reveal>
            {family.length > 0 && <div className="family-wall">
              {family.map(member => <figure key={member.name}>
                <Frame photo={member.photo} sizes="(max-width: 650px) 45vw, 280px" />
                <figcaption>{member.photo.caption ?? member.name}<small>{member.relationship}</small></figcaption>
              </figure>)}
            </div>}
            {memories.length > 0 && <div className="memory-notes">
              {memories.map(memory => <article key={memory.title}><h3>{memory.title}</h3><p>{memory.text}</p></article>)}
            </div>}
          </div>
        </section>}

        {features.memoryNotebook && diary.length > 0 && <section data-story-section="notebook" className="notebook section-space" id="notebook">
          <div className="wrap"><Reveal className="section-heading"><Ornament /><h2>Little Moments, Lifetime Memories</h2></Reveal>
            <div className="diary-grid">{diary.map(entry => <article className={`diary-entry diary-${entry.style ?? "lined"}`} key={`${entry.title}-${entry.date}`}>
              <p className="eyebrow">{entry.date}</p><h3>{entry.title}</h3><p className="script">{entry.text}</p><p className="diary-author">{entry.author}</p>
              {(entry.photos ?? (entry.photo ? [entry.photo] : [])).map(photo => <figure className="diary-photo" key={photo.src}><Frame photo={photo} sizes="(max-width: 700px) 85vw, 500px" />{photo.caption && <figcaption>{photo.caption}</figcaption>}</figure>)}
              {features.cinematicVideos && entry.video && <Film video={entry.video} />}
            </article>)}</div>
          </div>
        </section>}

        {bookPages.length > 0 && <section data-story-section="book" className="viewer-launch section-space" id="memory-book"><div className="wrap">
          <Reveal className="section-heading"><Ornament /><h2>Our Wedding Memory Book</h2></Reveal>
          <BookLauncher pages={bookPages} initials={couple.initials} />
        </div></section>}

        {features.photoGallery && <section data-story-section="gallery" className="wrap section-space" id="album">
          <Reveal className="section-heading text-balance"><p className="eyebrow">The wedding album</p><h2>Every little moment</h2><Ornament /></Reveal>
          <DeferredAlbum groups={album} />
        </section>}

        {(features.cinematicVideos || features.weddingReels) && films.length > 0 && <section data-story-section="films" className="film-section section-space" id="films">
          <div className="wrap">
            <Reveal className="section-heading text-balance"><Ornament /><h2>Memories in Motion</h2></Reveal>
            {features.cinematicVideos && <><Film video={wedding.featuredVideos?.[0] ?? films[0]} style="wide" />
            <div className="film-grid film-support">{films.filter(video => video.id !== (wedding.featuredVideos?.[0] ?? films[0]).id).map(video => <Film key={video.id} video={video} />)}</div></>}
            {features.weddingReels && <Reels videos={films} />}
          </div>
        </section>}

        {slides.length > 0 && <section data-story-section="slideshow" className="viewer-launch relive-launch section-space" id="relive"><div className="wrap">
          <Reveal className="section-heading"><Ornament /><h2>Relive Our Wedding</h2></Reveal>
          <SlideshowLauncher slides={slides} settings={features.backgroundMusic ? slideshow : { ...slideshow, song: undefined }} />
        </div></section>}
        {features.closing && <section data-story-section="closing" className="closing" aria-labelledby="closing-title">
          <Frame photo={wedding.closingPhoto} className="closing-image" />
          {features.decorativeAnimations && <Petals effect="gold" />}
          <Reveal className="closing-copy">
            <Ornament /><h2 id="closing-title">And So, Forever Begins...</h2>
            <p className="script">{wedding.closingMessage}</p>
            <p className="eyebrow">{names.join(" & ")} · {date}</p>
            <p className="closing-monogram script">{couple.initials}</p>
            {wedding.closingQuote && <blockquote className="script">{wedding.closingQuote}</blockquote>}
            <ClosingActions title={wedding.title} publicUrl={publicUrl} features={{ ...features, digitalFlipbook: bookPages.length > 0, cinematicSlideshow: slides.length > 0 }} />
          </Reveal>
        </section>}
        </StorySequence>
      </main>
      <footer><Flower2 size={18} /> {couple.initials} <span>·</span> {location} {wedding.demo && <span className="demo-label">Fictional wedding demo · Illustrative images</span>}</footer>
    </Experience>
    </PlaybackProvider>
  </div>;
}
