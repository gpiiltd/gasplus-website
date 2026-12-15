import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
} from "lucide-react";
import HERO_IMG from "../../assets/images/gasplus-bg.png";
import LNG_SHIP_IMG from "../../assets/images/gasplus-image-4.jpg";
import PIPELINE_IMG from "../../assets/images/gasplus-lng.jpeg";
import LNG_TANKS_IMG from "../../assets/images/lng-landing (1).jpeg";
import STORAGE_IMG from "../../assets/images/lng-3.jpeg";
import NLNG_LOGO from "../../assets/images/nlng-logo.png";
import GACN_LOGO from "../../assets/images/gacn-logo.png";
import { Button } from "../../components/Button";
import { Heading, Paragraph } from "../../components/Typography";
import TrustSection from "./TrustSection";
import { containerClass } from "../../utils/constants";
import routeNames from "../../routes/routes";
import { useNavigate } from "react-router-dom";
import { FadeIn } from "../../components/animations/Animations";

const PARTNERS = [
  {
    name: "GACN",
    logo: GACN_LOGO,
    description:
      "By combining GACN's role in connecting gas suppliers with buyers and GasPlus's expertise in gas development, infrastructure and delivery, our partnership with GACN aims to make natural gas more readily available for businesses, support local industries and create greater economic value from Nigeria's gas resources.",
    logoAlt: "GACN, Gas Aggregation Company Nigeria",
  },
  {
    name: "NLNG",
    logo: NLNG_LOGO,
    description:
      "Building on NLNG's LNG production capabilities and GasPlus's expertise in infrastructure, logistics and gas delivery, our partnership with NLNG aims to extend LNG to more businesses and industries, expand its use across Nigeria and create opportunities to reach new markets across Africa.",
    logoAlt: "NLNG",
  },
];

const HERO_SLIDES = [
  HERO_IMG,
  LNG_SHIP_IMG,
  PIPELINE_IMG,
  LNG_TANKS_IMG,
  STORAGE_IMG,
];

export default function Hero() {
  const navigate = useNavigate();
  const [activePartner, setActivePartner] = useState(PARTNERS.length);
  const [isPartnerPlaying, setIsPartnerPlaying] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [expandedPartners, setExpandedPartners] = useState<{
    activePartner: number;
    cards: Set<number>;
  }>(() => ({ activePartner: PARTNERS.length, cards: new Set() }));
  const [reservedPartnerHeight, setReservedPartnerHeight] = useState<number>();
  const [resetPartnerTrack, setResetPartnerTrack] = useState(false);
  const [partnerProgress, setPartnerProgress] = useState(0);
  const [shouldRevealPartnerText, setShouldRevealPartnerText] = useState(true);
  const [trackIndex, setTrackIndex] = useState(HERO_SLIDES.length);
  const activeSlide = trackIndex % HERO_SLIDES.length;
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const partnerTrackRef = useRef<HTMLDivElement>(null);
  const partnerMeasureRef = useRef<HTMLDivElement>(null);
  const partnerProgressRef = useRef(0);
  const shouldSnapThumbnailsRef = useRef(false);

  const movePartner = (direction: -1 | 1) => {
    setShouldRevealPartnerText(true);
    partnerProgressRef.current = 0;
    setPartnerProgress(0);
    setActivePartner((current) => current + direction);
  };

  const selectPartner = (index: number) => {
    if (activePartner % PARTNERS.length === index) return;

    setShouldRevealPartnerText(true);
    partnerProgressRef.current = 0;
    setPartnerProgress(0);
    setActivePartner(PARTNERS.length + index);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setTrackIndex((currentIndex) => currentIndex + 1);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const viewport = thumbnailsRef.current;
    const activeThumbnail = viewport?.querySelectorAll("button")[trackIndex];
    if (!viewport || !activeThumbnail) return;

    viewport.scrollTo({
      left:
        activeThumbnail.getBoundingClientRect().left -
        viewport.getBoundingClientRect().left +
        viewport.scrollLeft,
      behavior:
        shouldSnapThumbnailsRef.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
    shouldSnapThumbnailsRef.current = false;
  }, [trackIndex]);

  useEffect(() => {
    if (trackIndex < HERO_SLIDES.length * 2) return;

    const timeoutId = window.setTimeout(() => {
      shouldSnapThumbnailsRef.current = true;
      setTrackIndex(HERO_SLIDES.length);
    }, 600);

    return () => window.clearTimeout(timeoutId);
  }, [trackIndex]);

  useEffect(() => {
    if (!isPartnerPlaying) return;

    const duration = 3000;
    const startedAt = Date.now() - (partnerProgressRef.current / 100) * duration;
    const intervalId = window.setInterval(() => {
      const progress = Math.min(((Date.now() - startedAt) / duration) * 100, 100);
      partnerProgressRef.current = progress;
      setPartnerProgress(progress);

      if (progress === 100) {
        setShouldRevealPartnerText(true);
        partnerProgressRef.current = 0;
        setPartnerProgress(0);
        setActivePartner((current) => current + 1);
      }
    }, 50);

    return () => window.clearInterval(intervalId);
  }, [activePartner, isPartnerPlaying]);

  useLayoutEffect(() => {
    const measuredCards = partnerMeasureRef.current?.querySelectorAll<HTMLElement>(
      "[data-partner-measure]",
    );
    if (!measuredCards?.length) return;

    const updateReservedHeight = () => {
      const cardHeights = Array.from(
        measuredCards,
        (card) => card.getBoundingClientRect().height,
      );
      setReservedPartnerHeight(Math.max(...cardHeights));
    };

    const observer = new ResizeObserver(updateReservedHeight);
    measuredCards.forEach((card) => observer.observe(card));
    updateReservedHeight();
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        aria-label="GasPlus energy solutions"
        aria-roledescription="carousel"
        className="relative flex min-h-[min(500px,calc(100svh-60px))] flex-col overflow-hidden bg-gray-950 sm:min-h-[clamp(30rem,75svh,48rem)] lg:min-h-[min(56rem,calc(100svh-60px))]"
      >
        <div className="absolute inset-0">
          {HERO_SLIDES.map((image, index) => (
            <img
              key={image}
              src={image}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-gray-/20 to-gray-/10" />
        </div>

        {/* Content */}
        <div
          className={`relative z-10 ${containerClass} flex flex-1 items-start pt-24 pb-10 sm:items-center sm:py-12 lg:py-16`}
        >
          <div className="w-full max-w-3xl lg:pl-10">
            <FadeIn direction="up" delay={100} threshold={0}>
              <Heading
                level={1}
                className="!text-[clamp(2.5rem,5.5vw,4.0625rem)] font-bold leading-[1.1] !text-white"
              >
                Dependable power and gas solutions for your operations
              </Heading>
            </FadeIn>

            <FadeIn direction="up" delay={250} threshold={0}>
              <Paragraph className="mt-5 max-w-md !text-base text-white">
                GasPlus is committed to delivering high-quality, sustainable and
                advanced energy solutions, with extensive experience in gas
                power generation and maintenance.
              </Paragraph>
            </FadeIn>

            <FadeIn direction="up" delay={550} threshold={0}>
              <div className="mt-6">
                <Button
                  onClick={() => navigate(`/${routeNames.contact}`)}
                  className="!px-8"
                >
                  Contact Us
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <TrustSection />
      <section
        aria-labelledby="partners-heading"
        className="relative overflow-hidden bg-white py-10 sm:py-12"
      >
        <div className="site-container grid items-center gap-8 lg:grid-cols-[504px_minmax(0,1fr)] lg:gap-10">
          <div id="partners-heading" className="py-3 lg:px-10">
            <FadeIn direction="up" threshold={0.25}>
              <Heading
                level={2}
                className="!text-[48px] font-bold !text-[#4A742F]"
              >
                Our partners
              </Heading>
              <Paragraph className="mt-3  !text-[18px] font-medium !leading-[1.3] !text-[#595959]">
                We work with organisations that share our vision to advance
                Nigeria's energy sector and unlock the full potential of natural
                gas.
              </Paragraph>
            </FadeIn>
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous partner"
                onClick={() => movePartner(-1)}
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d1d5db] text-[#1d2939] transition-colors hover:border-[#91ce70] hover:text-[#6fae4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91ce70]"
              >
                <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <span
                aria-live="polite"
                className="min-w-[3rem] text-center text-base font-semibold text-[#475467]"
              >
                {((activePartner % PARTNERS.length) + PARTNERS.length) %
                  PARTNERS.length +
                  1}{" "}
                / {PARTNERS.length}
              </span>
              <button
                type="button"
                aria-label="Next partner"
                onClick={() => movePartner(1)}
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d1d5db] text-[#1d2939] transition-colors hover:border-[#91ce70] hover:text-[#6fae4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91ce70]"
              >
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={isPartnerPlaying ? "Pause partner slides" : "Play partner slides"}
                aria-pressed={isPartnerPlaying}
                onClick={() => setIsPartnerPlaying((playing) => !playing)}
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d1d5db] text-[#1d2939] transition-colors hover:border-[#91ce70] hover:text-[#6fae4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91ce70]"
              >
                {isPartnerPlaying ? (
                  <Pause aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                )}
              </button>
            </div>
          </div>

          <div className="min-w-0">
            <div
              className="relative -mr-4 overflow-hidden bg-gradient-to-br from-[#f6fbf3] to-[#f7f2f7] py-6 pl-5 [container-type:inline-size] [--partner-active-height:280px] [--gap:20px] [--peek:56px] sm:-mr-10 sm:pl-7 sm:[--partner-active-height:364px] sm:[--gap:32px] sm:[--peek:80px] lg:-mr-8 lg:pl-8 lg:[--peek:72px]"
              style={{ "--card": "min(598px, calc(100cqw - var(--gap) - var(--peek)))" } as React.CSSProperties}
            >
              <div
                className={`flex w-max items-start gap-[var(--gap)] ${resetPartnerTrack ? "transition-none" : "transition-transform duration-500 ease-in-out"}`}
                ref={partnerTrackRef}
                onTransitionEnd={(event) => {
                  if (
                    event.target !== event.currentTarget ||
                    event.propertyName !== "transform"
                  ) {
                    return;
                  }

                  if (activePartner >= PARTNERS.length && activePartner < PARTNERS.length * 2) return;

                  const slideIndex =
                    ((activePartner % PARTNERS.length) + PARTNERS.length) %
                    PARTNERS.length;
                  const normalizedIndex = PARTNERS.length + slideIndex;
                  setShouldRevealPartnerText(false);
                  setResetPartnerTrack(true);
                  setActivePartner(normalizedIndex);
                  window.requestAnimationFrame(() =>
                    window.requestAnimationFrame(() =>
                      setResetPartnerTrack(false),
                    ),
                  );
                }}
                style={{
                  minHeight: reservedPartnerHeight
                    ? `max(var(--partner-active-height), ${reservedPartnerHeight * 0.78}px)`
                    : undefined,
                  transform: `translateX(calc(${activePartner} * -1 * (var(--card) + var(--gap))))`,
                }}
              >
                {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, index) => {
                  const isActive = activePartner === index;
                  const isExpanded =
                    expandedPartners.activePartner === activePartner &&
                    expandedPartners.cards.has(index);

                  return (
                  <article
                    key={`${partner.name}-${index}`}
                    data-partner-card
                    aria-current={isActive ? "true" : undefined}
                    className="flex w-[var(--card)] shrink-0 flex-col overflow-hidden rounded-[12px] border border-black/[0.04] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)]"
                    style={{
                      height: isExpanded
                        ? "auto"
                        : reservedPartnerHeight
                          ? isActive
                            ? "var(--partner-active-height)"
                            : reservedPartnerHeight * 0.78
                          : undefined,
                      minHeight: isExpanded
                        ? "var(--partner-active-height)"
                        : undefined,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p
                        key={isActive ? `active-${activePartner}` : `idle-${index}`}
                        data-partner-text
                        className={`min-h-0 px-5 pt-6 pb-2 font-outfit text-base !font-normal leading-6 tracking-[-0.5px] text-[#314E20] sm:px-6 sm:text-lg sm:leading-7 lg:text-2xl lg:leading-8 ${
                          isActive && shouldRevealPartnerText
                            ? "partner-text-reveal"
                            : ""
                        } ${
                          isExpanded
                            ? ""
                            : "line-clamp-6 sm:line-clamp-8"
                        }`}
                        style={
                          isExpanded
                            ? undefined
                            : {
                                maskImage:
                                  "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
                                WebkitMaskImage:
                                  "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
                              }
                        }
                      >
                        {partner.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedPartners((current) => {
                          const next =
                            current.activePartner === activePartner
                              ? new Set(current.cards)
                              : new Set<number>();
                          if (next.has(index)) {
                            next.delete(index);
                          } else {
                            next.add(index);
                          }
                          return { activePartner, cards: next };
                        })
                      }
                      className="mb-4 ml-5 inline-flex w-fit shrink-0 cursor-pointer items-center gap-1 text-sm font-semibold text-[#6fae4a] hover:text-[#518b35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91ce70] sm:ml-6"
                    >
                      {isExpanded ? "Show less" : "Show more"}
                      {isExpanded ? (
                        <ChevronUp aria-hidden="true" className="h-4 w-4" />
                      ) : (
                        <ChevronDown aria-hidden="true" className="h-4 w-4" />
                      )}
                    </button>
                    <div className="mt-auto flex h-[64px] shrink-0 items-center border-t border-gray-100 px-5 sm:px-6">
                      <img
                        src={partner.logo}
                        alt={partner.logoAlt}
                        className={`object-contain ${
                          partner.name === "GACN" ? "h-10 w-28" : "h-10 w-11"
                        }`}
                      />
                    </div>
                  </article>
                  );
                })}
              </div>
              <div
                ref={partnerMeasureRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 flex flex-col opacity-0"
              >
                {PARTNERS.map((partner) => (
                  <article
                    key={`measure-${partner.name}`}
                    data-partner-measure
                    className="flex w-[var(--card)] flex-col overflow-hidden rounded-[12px] border border-black/[0.04] bg-white"
                  >
                    <p className="px-5 pt-6 pb-2 font-outfit text-base font-normal leading-6 tracking-[-0.5px] text-[#314E20] sm:px-6 sm:text-lg sm:leading-7 lg:text-2xl lg:leading-8">
                      {partner.description}
                    </p>
                    <div className="mt-auto flex h-[64px] shrink-0 items-center border-t border-gray-100 px-5 sm:px-6">
                      <img
                        src={partner.logo}
                        alt=""
                        className={`object-contain ${partner.name === "GACN" ? "h-10 w-28" : "h-10 w-11"}`}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="mt-5 flex justify-center gap-2" aria-label="Choose a partner">
              {PARTNERS.map((partner, index) => {
                const isActive =
                  ((activePartner % PARTNERS.length) + PARTNERS.length) %
                    PARTNERS.length ===
                  index;

                return (
                  <button
                    key={partner.name}
                    type="button"
                    aria-label={`Show ${partner.name} partnership`}
                    aria-pressed={isActive}
                    onClick={() => selectPartner(index)}
                    className={`h-3 overflow-hidden rounded-full bg-[#d7d7d7] transition-[width] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91ce70] ${
                      isActive ? "w-10" : "w-3"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="block h-full rounded-full bg-[#91ce70] transition-[width] duration-75"
                      style={{ width: isActive ? `${partnerProgress}%` : 0 }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
