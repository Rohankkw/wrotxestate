import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { PropertyRecord } from '../data/properties';

interface HeroWindowProps {
  flagship: PropertyRecord;
  onInspect: (property: PropertyRecord) => void;
}

interface AnchorInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
  radius: number;
  dx: number;
  dy: number;
  startScale: number;
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
// Gentle weighted cubic ease so the arch feels like opening a tall shutter
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function HeroWindow({ flagship, onInspect }: HeroWindowProps) {
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const outerBorderRef = useRef<HTMLDivElement>(null);
  const matteRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const openOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const anchor = anchorRef.current;
    const outerBorder = outerBorderRef.current;
    const matte = matteRef.current;
    const mediaWrap = mediaWrapRef.current;
    const img = imgRef.current;
    const copy = copyRef.current;
    const caption = captionRef.current;
    const openOverlay = openOverlayRef.current;

    if (
      !track ||
      !sticky ||
      !anchor ||
      !outerBorder ||
      !matte ||
      !mediaWrap ||
      !img ||
      !copy ||
      !caption ||
      !openOverlay
    ) {
      return;
    }

    const desktopMq = window.matchMedia('(min-width: 981px)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let anchorInsets: AnchorInsets = {
      top: 40,
      right: 80,
      bottom: 48,
      left: 760,
      radius: 240,
      dx: 300,
      dy: 0,
      startScale: 0.36,
    };
    let rafId = 0;

    const clearInlineStyles = () => {
      outerBorder.style.clipPath = '';
      matte.style.clipPath = '';
      mediaWrap.style.clipPath = '';
      img.style.transform = '';
      copy.style.opacity = '';
      copy.style.transform = '';
      copy.style.pointerEvents = '';
      caption.style.opacity = '';
      caption.style.transform = '';
      openOverlay.style.opacity = '';
      openOverlay.style.transform = '';
    };

    const measureAnchor = () => {
      if (!desktopMq.matches || reduceMq.matches) return;
      const sRect = sticky.getBoundingClientRect();
      const aRect = anchor.getBoundingClientRect();
      const top = Math.max(0, aRect.top - sRect.top);
      const left = Math.max(0, aRect.left - sRect.left);
      const right = Math.max(0, sRect.right - aRect.right);
      const bottom = Math.max(0, sRect.bottom - aRect.bottom);
      const radius = Math.min(280, aRect.width / 2);

      // Center offset from sticky viewport center to the arched window center
      const dx = aRect.left + aRect.width / 2 - (sRect.left + sRect.width / 2);
      const dy = aRect.top + aRect.height / 2 - (sRect.top + sRect.height / 2);

      // Natural ratio (3:4 portrait): width = sticky width, height = width / natRatio
      const natRatio =
        img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.75;
      const virtualH = Math.max(sRect.height, sRect.width / natRatio);
      const startScale = Math.max(aRect.width / sRect.width, aRect.height / virtualH);

      anchorInsets = { top, right, bottom, left, radius, dx, dy, startScale };
    };

    const applyFrame = () => {
      rafId = 0;
      if (!desktopMq.matches || reduceMq.matches) {
        clearInlineStyles();
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - sticky.offsetHeight);
      const raw = clamp01((70 - trackRect.top) / scrollable);

      // Expand the arched jharokha window across 0 -> 0.88 of scroll
      const expand = easeInOutCubic(clamp01(raw / 0.86));
      const inv = 1 - expand;

      const t = anchorInsets.top * inv;
      const r = anchorInsets.right * inv;
      const b = anchorInsets.bottom * inv;
      const l = anchorInsets.left * inv;
      const archR = anchorInsets.radius * inv;
      const footR = 4 * inv;

      // Shrink the 1.5px brass rim & 8px chalk matte cleanly to 0 at full bleed
      const matFade = 1 - clamp01((expand - 0.65) / 0.35);
      const rim = 1.5 * matFade;
      const gap = 9 * matFade;

      outerBorder.style.clipPath = `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${archR.toFixed(1)}px ${archR.toFixed(1)}px ${footR.toFixed(1)}px ${footR.toFixed(1)}px)`;

      const mR = Math.max(0, archR - rim);
      matte.style.clipPath = `inset(${(t + rim).toFixed(1)}px ${(r + rim).toFixed(1)}px ${(b + rim).toFixed(1)}px ${(l + rim).toFixed(1)}px round ${mR.toFixed(1)}px ${mR.toFixed(1)}px ${Math.max(0, footR - rim).toFixed(1)}px ${Math.max(0, footR - rim).toFixed(1)}px)`;

      const iR = Math.max(0, archR - gap);
      mediaWrap.style.clipPath = `inset(${(t + gap).toFixed(1)}px ${(r + gap).toFixed(1)}px ${(b + gap).toFixed(1)}px ${(l + gap).toFixed(1)}px round ${iR.toFixed(1)}px ${iR.toFixed(1)}px ${Math.max(0, footR - gap).toFixed(1)}px ${Math.max(0, footR - gap).toFixed(1)}px)`;

      // Glide & scale the courtyard photo from exact arch framing (rest) to full-bleed cover (open)
      const imgScale = anchorInsets.startScale + (1 - anchorInsets.startScale) * expand;
      const tx = anchorInsets.dx * inv;
      const ty = anchorInsets.dy * inv;
      img.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), 0) scale(${imgScale.toFixed(4)})`;

      // Fade left editorial column & caption out early so they never collide with the expanding arch
      const textFade = 1 - clamp01(raw / 0.38);
      const textLift = -26 * clamp01(raw / 0.42);
      copy.style.opacity = textFade.toFixed(3);
      copy.style.transform = `translate3d(0, ${textLift.toFixed(1)}px, 0)`;
      copy.style.pointerEvents = textFade < 0.15 ? 'none' : 'auto';

      caption.style.opacity = textFade.toFixed(3);
      caption.style.transform = `translate3d(0, ${(12 * (1 - textFade)).toFixed(1)}px, 0)`;

      // Reveal calm courtyard window-open caption once the frame covers the hero
      const reveal = clamp01((raw - 0.72) / 0.24);
      openOverlay.style.opacity = reveal.toFixed(3);
      openOverlay.style.transform = `translate3d(0, ${(16 * (1 - reveal)).toFixed(1)}px, 0)`;
    };

    const scheduleFrame = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyFrame);
    };

    const handleResize = () => {
      measureAnchor();
      scheduleFrame();
    };

    const handleImgLoad = () => {
      measureAnchor();
      scheduleFrame();
    };

    measureAnchor();
    applyFrame();

    img.addEventListener('load', handleImgLoad);
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', handleResize);
    desktopMq.addEventListener('change', handleResize);
    reduceMq.addEventListener('change', handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      img.removeEventListener('load', handleImgLoad);
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', handleResize);
      desktopMq.removeEventListener('change', handleResize);
      reduceMq.removeEventListener('change', handleResize);
    };
  }, []);

  return (
    <section ref={trackRef} className="hero-scroll-track" aria-labelledby="hero-heading">
      <div ref={stickyRef} className="hero-sticky">
        {/* Expanding GPU-composited window layers (desktop with motion enabled) */}
        <div className="hero-window-stage" aria-hidden="true">
          <div ref={outerBorderRef} className="hero-window-rim" />
          <div ref={matteRef} className="hero-window-matte" />
          <div ref={mediaWrapRef} className="hero-window-media">
            <img
              ref={imgRef}
              src={flagship.image}
              alt=""
              className="hero-window-img"
              loading="eager"
              fetchPriority="high"
            />
            <div ref={openOverlayRef} className="hero-window-open-overlay">
              <div className="hero-open-caption">
                <span className="ref-code">{flagship.deedCode} · {flagship.enclave}, Jaipur</span>
                <p className="hero-open-title">{flagship.title}</p>
                <span className="hero-open-sub">Continue down to explore Jaipur enclaves</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resting split editorial broadsheet grid */}
        <div className="container hero-split hero-sticky-grid">
          <div ref={copyRef} className="hero-text-col">
            <h1 id="hero-heading" className="hero-headline">
              Jaipur havelis &amp; estates of lasting stone
            </h1>
            <p className="hero-sub">
              Wrotx Properties represents restored courtyard havelis, Aravalli manors, and
              contemporary sandstone developments across Jaipur, Rajasthan — presented by measured
              dossier and private appointment.
            </p>

            <div className="hero-cta-row">
              <a href="#portfolio" className="btn btn-indigo">
                Explore Jaipur portfolio
                <ArrowDownRight size={17} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a href="#office" className="link-underline">
                Arrange private viewing
              </a>
            </div>

            <div className="hero-featured-strip">
              <div>
                <span className="hero-fact-value">5 Estates</span>
                <span className="hero-fact-label">Sample Jaipur holdings</span>
              </div>
              <div>
                <span className="hero-fact-value">1908 – 2027</span>
                <span className="hero-fact-label">Architectural span</span>
              </div>
              <div>
                <span className="hero-fact-value">₹13.8 – ₹44 Cr</span>
                <span className="hero-fact-label">Illustrative guide band</span>
              </div>
            </div>
          </div>

          <div className="hero-arch-col">
            <button
              ref={anchorRef}
              type="button"
              className="jharokha-media-btn hero-arch-anchor"
              onClick={() => onInspect(flagship)}
              aria-label={`Inspect featured Jaipur estate ${flagship.title}`}
            >
              {/* Static fallback visible on mobile or reduced motion; desktop shows expanding stage aligned over this box */}
              <div className="jharokha-frame hero-arch-fallback">
                <div className="jharokha-media">
                  <img
                    src={flagship.image}
                    alt={flagship.imageAlt}
                    className="jharokha-img"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </button>
            <div ref={captionRef} className="jharokha-caption">
              <span>
                <strong>{flagship.title}</strong> · {flagship.enclave}
              </span>
              <span className="tabular">{flagship.priceCr} (sample)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
