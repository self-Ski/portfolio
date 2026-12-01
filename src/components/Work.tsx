"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getThumbnailSrc, workArchive, type WorkItem } from "@/data/work";

function pick(titles: string[]) {
  return titles.map((title) => {
    const work = workArchive.find((item) => item.title === title);
    if (!work) throw new Error(`Missing portfolio project: ${title}`);
    return work;
  });
}

const ads = pick([
  "Dealer testimonials", "Keep bike leads warm", "Why dealerships need AI", "NaviGuide App Ad",
  "Untouched leads", "Dealer check-in", "SkillCapped Script & Content Strategy", "Three problems in automotive",
  "Viral AI, serious money", "Hanoverian Ad", "Stop choosing between buyers",
  "Mayfair Ad", "Al Marssa Restaurant Ad", "Verena Perfume Ad",
]);
const content = pick([
  "Garmin Qatar Campaign Reel", "Qinnovation Product Ad", "Verena Perfume Ad", "TODA Clothing Ad",
  "Why dealerships need AI", "The M Center Ad", "Healthy Reel", "Dealer testimonials",
  "AI-Native Sample - Higgsfield", "WhipSkiMaroc Short", "Viral AI, serious money",
]);
const motion = pick(["Jumia 3D Motion Graphics", "Glovo Motion Graphics", "WhipSkiMaroc Motion Graphics", "iPhone 20 Ultra Motion Graphics", "Car Reveal Vlog"]);
const instagramWork = pick(["Carvertical Ad Spot", "WhipSkiMaroc - 5M+ Views"]);

function youtubePreviewUrl(item: WorkItem) {
  if (!item.videoUrl?.includes("youtube.com/embed/")) return null;
  const url = new URL(item.videoUrl);
  const id = url.pathname.split("/").pop()!;
  for (const [key, value] of Object.entries({ autoplay: "1", mute: "1", controls: "0", loop: "1", playlist: id, playsinline: "1", rel: "0", disablekb: "1", fs: "0" })) url.searchParams.set(key, value);
  return url.toString();
}

function Preview({ item, running }: { item: WorkItem; running: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const embed = !item.previewUrl ? youtubePreviewUrl(item) : null;

  useEffect(() => {
    const node = container.current;
    const currentVideo = video.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      const player = video.current;
      if (!player) return;
      if (entry.isIntersecting && running && !document.hidden) {
        if (!player.getAttribute("src")) player.src = item.previewUrl!;
        void player.play().catch(() => { /* Poster remains visible when autoplay is unavailable. */ });
      } else {
        player.pause();
      }
    }, { threshold: 0.01 });
    observer.observe(node);
    const onVisibility = () => {
      setTabVisible(!document.hidden);
      if (document.hidden) video.current?.pause();
      else { observer.unobserve(node); observer.observe(node); }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      currentVideo?.pause();
    };
  }, [item.previewUrl, running]);

  return (
    <div ref={container} className="work-card-media" style={{ "--source-aspect": item.previewAspect ?? (item.vertical ? 9 / 16 : 16 / 9) } as CSSProperties}>
      {/* Posters remain visible until a preview has a decoded frame. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getThumbnailSrc(item)} alt="" loading="lazy" decoding="async" draggable={false}
        onError={(event) => {
          const node = event.currentTarget;
          if (node.src.includes("maxresdefault.jpg")) node.src = node.src.replace("maxresdefault.jpg", "hqdefault.jpg");
        }} />
      {item.previewUrl && (
        <video ref={video} autoPlay muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={(event) => { event.currentTarget.style.opacity = "1"; }}
          onError={(event) => { event.currentTarget.style.opacity = "0"; }} />
      )}
      {embed && visible && running && tabVisible && (
        <iframe className="work-preview-embed" src={embed} title={`${item.title} muted preview`}
          tabIndex={-1} aria-hidden="true" allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin" />
      )}
    </div>
  );
}

function VideoRow({ title, description, items, reverse, wide, paused, onSelect }: {
  title: string; description: string; items: WorkItem[]; reverse?: boolean; wide?: boolean;
  paused: boolean; onSelect: (item: WorkItem) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const interactingUntil = useRef(0);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const node = viewport.current;
    const firstGroup = group.current;
    if (!node || !firstGroup || paused || focused) return;
    let frame = 0;
    let previous = 0;
    let position = node.scrollLeft;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(node);
    const tick = (now: number) => {
      const elapsed = previous ? Math.min(now - previous, 50) : 0;
      previous = now;
      const width = firstGroup.offsetWidth;
      if (visible && !document.hidden && !dragging.current && now > interactingUntil.current && width > 0) {
        // Keep the fractional distance between frames: scrollLeft can round
        // sub-pixel writes to zero on high-refresh displays.
        position += elapsed * .027 * (reverse ? -1 : 1);
        if (position >= width) position -= width;
        else if (position < 0) position += width;
        node.scrollLeft = position;
      } else {
        position = node.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [paused, focused, reverse]);

  return (
    <div className="work-row">
      <div className="work-row-heading">
        <h3>{title}</h3><p>{description}</p>
      </div>
      <div ref={viewport} className={`work-row-viewport ${wide ? "work-row-wide" : ""}`}
        aria-label={`${title} videos`} role="region"
        onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onPointerDown={() => { dragging.current = true; }}
        onPointerUp={() => { dragging.current = false; interactingUntil.current = performance.now() + 2500; }}
        onPointerCancel={() => { dragging.current = false; interactingUntil.current = performance.now() + 2500; }}
        onPointerLeave={() => { dragging.current = false; }}
        onWheel={() => { interactingUntil.current = performance.now() + 2500; }}>
        <div className="work-row-track">
          {[0, 1, 2].map((copy) => (
            <div key={copy} ref={copy === 0 ? group : undefined} className="work-row-group" aria-hidden={copy > 0 ? true : undefined}>
              {items.map((item) => (
                <button key={item.title} type="button" className="work-card" tabIndex={copy > 0 ? -1 : 0}
                  aria-label={`Watch ${item.title}`} onClick={() => onSelect(item)}>
                  <Preview item={item} running={!paused} />
                  <span className="work-card-shade" />
                  <span className="work-card-category">{item.categories[0]}</span>
                  <span className="work-card-bottom">
                    <span><span className="work-card-title">{item.title}</span><span className="work-card-detail">{item.views || "Watch full video"}</span></span>
                    <span className="work-play" aria-hidden="true">▶</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoDialog({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = "hidden";
    return () => { node?.close(); document.body.style.overflow = overflow; previousFocus?.focus({ preventScroll: true }); };
  }, []);
  const url = item.videoUrl ? new URL(item.videoUrl) : null;
  if (url?.hostname.includes("youtube.com")) url.searchParams.set("autoplay", "1");
  const directVideo = url?.pathname.endsWith(".mp4");
  return (
    <dialog ref={dialog} className="work-dialog" aria-labelledby="work-dialog-title" onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="work-dialog-panel">
        <header><h3 id="work-dialog-title">{item.title}</h3><button type="button" onClick={onClose} aria-label="Close video">✕</button></header>
        <div className={`work-dialog-player ${item.vertical ? "is-vertical" : ""} ${item.previewAspect === 1 ? "is-square" : ""}`}>
          {url && (directVideo
            ? <video src={url.toString()} controls autoPlay playsInline aria-label={item.title} />
            : <iframe src={url.toString()} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />)}
        </div>
        <div className="work-dialog-caption"><p>{item.context}</p>{item.subtitle && <p>{item.subtitle}</p>}
          {item.videoUrl && <a href={item.videoUrl} target="_blank" rel="noopener noreferrer">Open video in a new tab ↗</a>}
        </div>
      </div>
    </dialog>
  );
}

export default function Work({ featured = false }: { featured?: boolean }) {
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const paused = userPaused;
  return (
    <section id={featured ? "work" : "more-work"} className={`work-showcase ${featured ? "is-featured" : ""}`}>
      <div className="work-section-heading">
        <div><p className="work-eyebrow">{featured ? "Selected work" : "More of my work"}</p>
          {!featured && <h2>Creator videos &amp; motion graphics.</h2>}
        </div>
        <button type="button" className="work-motion-toggle" aria-pressed={paused} onClick={() => setUserPaused(!paused)}>
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      {featured ? (
        <VideoRow title="Dealership Accelerator & selected ads" description="Recent English ads first, followed by brand work." items={ads} paused={paused || !!selected} onSelect={setSelected} />
      ) : (
        <>
          <VideoRow title="Brands, creators & AI" description="Garmin, product ads, more DA work, and my own channel." items={content} reverse paused={paused || !!selected} onSelect={setSelected} />
          <VideoRow title="Motion graphics & longer edits" description="Built in Fusion. Cut in Resolve." items={motion} wide paused={paused || !!selected} onSelect={setSelected} />
          <div className="work-creator-note">
            <h3>WhipSkiMaroc — my own automotive channel</h3>
            <p>I built WhipSkiMaroc to <strong>130K+ followers</strong> across Instagram and YouTube, writing, shooting, and editing the videos myself.</p>
          </div>
          <div className="work-instagram-links">
            <p>More from WhipSkiMaroc</p>
            {instagramWork.map((item) => <a key={item.title} href={item.videoUrl} target="_blank" rel="noopener noreferrer">{item.title} · {item.views} ↗</a>)}
          </div>
        </>
      )}
      {selected && <VideoDialog item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
