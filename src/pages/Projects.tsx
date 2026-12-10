import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Button } from "../components/Button";
import ImageWithLoader from "../components/ImageWithLoader";
import { Heading } from "../components/Typography";
import { containerClass } from "../utils/constants";
import { FadeIn, StaggerChildren } from "../components/animations/Animations";
import flareCard from "../assets/images/flaregas.svg";
import flareHero from "../assets/images/flaregas-full.svg";
import nlngCard from "../assets/images/nlng.svg";
import nlngHero from "../assets/images/nlng-full.svg";
import marineCard from "../assets/marine.svg";
import marineHero from "../assets/images/marine-full.svg";
import flareWork from "../assets/images/whiteman.png";
import flareFacility from "../assets/images/refinery.png";
import flareAerial from "../assets/images/refinery2.png";

const PROJECTS = [
  {
    slug: "flare-gas-recovery",
    title: "Flare Gas Recovery & Commercialisation",
    cardImage: flareCard,
    heroImage: flareHero,
    summary:
      "Turning flared gas into sustainable energy and economic value.",
    intro:
      "At GasPlus Synergy Limited, we are committed to unlocking the value of Nigeria’s stranded and underutilised natural gas resources through innovative flare gas recovery, utilisation and commercialisation solutions.",
    description:
      "We work with upstream operators and strategic partners to develop viable solutions for capturing associated gas that would otherwise be flared, transforming it into a valuable energy resource for industrial, commercial and power generation applications.",
    details:
      "Our approach integrates gas recovery, processing, conditioning, evacuation, transportation and end-use development to deliver commercially viable gas utilisation pathways. Through existing pipeline infrastructure and the development of dedicated gas infrastructure, we seek to connect recovered gas to markets where it can generate economic value and support industrial growth.",
  },
  {
    slug: "nlng-domestic-lng-scheme",
    title: "NLNG Domestic LNG Scheme",
    cardImage: nlngCard,
    heroImage: nlngHero,
    summary:
      "Partnering with NLNG to distribute NLNG to the Nigerian domestic market.",
    intro:
      "Partnering with NLNG to distribute NLNG to the Nigerian domestic markets for end-use applications.",
    description:
      "As part of our gas transition framework, we signed a ten-year off-take contract with Nigeria LNG for the distribution of LNG to the domestic market to support industrial manufacturing, estates, off-grid power generation and auto gas adoption.",
    details:
      "We are utilising a reliable truck-based distribution infrastructure to supply domestic LNG to our end users.",
  },
  {
    slug: "marine-lng-bunkering",
    title: "Marine LNG Bunkering",
    cardImage: marineCard,
    heroImage: marineHero,
    summary: "Africa’s premiere marine LNG bunkering hub in West Africa.",
    intro:
      "Africa’s premiere marine LNG bunkering hub in West Africa.",
    description:
      "In line with the IMO regulations around marine fuel, we are setting up Africa’s premiere marine LNG bunkering hub in West Africa.",
    details:
      "Our marine LNG solution supports cleaner marine operations with a dependable supply model designed around the needs of vessel operators and the wider maritime sector.",
  },
];

function OtherProjects({ currentSlug }: { currentSlug: string }) {
  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-0 bg-[#E6FDDD] [clip-path:polygon(0_0,100%_0,100%_100%,44%_100%,33%_calc(100%_-_44px),0_calc(100%_-_44px))]"
      />
      <div className={`${containerClass} relative z-10`}>
        <div className="lg:mx-[3.8%]">
          <FadeIn direction="up" threshold={0.2}>
            <Heading level={2} className="!text-xl font-bold text-gray-950 sm:!text-2xl">
              Other projects
            </Heading>
          </FadeIn>
          <StaggerChildren className="mt-5 grid max-w-4xl grid-cols-2 gap-4 sm:gap-6" staggerDelay={120} threshold={0.1}>
            {PROJECTS.filter((project) => project.slug !== currentSlug).map((project) => (
              <article key={project.slug} className="max-w-[410px]">
              <Link to={`/projects/${project.slug}`} className="block overflow-hidden rounded-sm">
                <img
                  src={project.cardImage}
                  alt=""
                  loading="lazy"
                  className="aspect-[410/220] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </Link>
              <h3 className="mt-2 text-sm font-bold leading-snug text-gray-950 sm:text-base">
                <Link to={`/projects/${project.slug}`} className="hover:text-green-800">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-700  sm:text-sm">
                {project.summary}
              </p>
              <Link
                to={`/projects/${project.slug}`}
                className="mt-2 inline-flex items-center text-xs font-semibold text-[#4E8A2F] hover:underline sm:text-sm"
              >
                Read more <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              </article>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects-section-heading" className="bg-white py-10 sm:py-14">
      <div className={containerClass}>
        <div id="projects-section-heading" className="scroll-mt-6 lg:ml-[3.8%]">
          <FadeIn direction="up" threshold={0.3}>
            <Heading level={2} className="!text-2xl font-bold text-gray-950 sm:!text-3xl">
              Our projects
            </Heading>
          </FadeIn>
        </div>
        <StaggerChildren className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-[3.8%] lg:grid-cols-3" staggerDelay={120} threshold={0.1}>
          {PROJECTS.map((project) => (
            <article key={project.slug} className="min-w-0">
              <Link to={`/projects/${project.slug}`} className="block overflow-hidden rounded-md">
              <img
                  src={project.cardImage}
                  alt=""
                  loading="lazy"
                className="aspect-[410/250] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </Link>
              <h3 className="mt-3 text-base font-bold leading-snug text-gray-950">
                <Link to={`/projects/${project.slug}`} className="hover:text-green-800">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-700">{project.summary}</p>
              <Link
                to={`/projects/${project.slug}`}
                className="mt-2 inline-flex items-center text-sm font-semibold text-[#4E8A2F] hover:underline"
              >
                Read more <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function FlareGasContent({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <div className="mt-8 space-y-8">
      <FadeIn direction="up" threshold={0.15}>
        <section>
          <h2 className="font-display text-[32px] font-semibold leading-[36px] tracking-[-1px] text-[#333333]">{project.summary}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{project.intro}</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{project.description}</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{project.details}</p>
        </section>
      </FadeIn>
      <FadeIn direction="up" threshold={0.15} delay={80}>
        <ImageWithLoader src={flareWork} alt="Worker in protective clothing operating gas infrastructure" loading="lazy" wrapperClassName="aspect-[960/388] w-full max-w-4xl rounded-sm" className="h-full w-full object-cover" />
      </FadeIn>
      <FadeIn direction="up" threshold={0.15}>
        <section>
          <h2 className="text-lg font-bold text-gray-950">Our flare gas monetisation solutions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
            <li><strong>Gas Recovery &amp; Evacuation:</strong> Development of solutions to capture flare gas and evacuate recovered volumes for productive utilisation.</li>
            <li><strong>Pipeline Gas Commercialisation:</strong> Processing and conditioning recovered gas to required specifications for transportation through existing gas infrastructure and onward delivery to industrial offtakers.</li>
            <li><strong>Gas-to-Power Generation:</strong> Conversion of recovered gas into reliable electricity through captive power, independent power projects and distributed energy solutions.</li>
            <li><strong>CNG Development:</strong> Compression and distribution of recovered gas through virtual pipeline systems to customers beyond the reach of conventional pipeline networks.</li>
            <li><strong>Mini-LNG Solutions:</strong> Development of small-scale liquefaction infrastructure to unlock gas supply to remote industrial, commercial and off-grid markets.</li>
            <li><strong>Emerging Gas Utilisation:</strong> Exploring gas-powered digital infrastructure, including data centres, high-performance computing and other energy-intensive applications.</li>
          </ul>
        </section>
      </FadeIn>
      <FadeIn direction="up" threshold={0.15} delay={80}>
        <ImageWithLoader src={flareFacility} alt="Refinery piping and processing equipment" loading="lazy" wrapperClassName="aspect-[960/388] w-full max-w-4xl rounded-sm" className="h-full w-full object-cover" />
      </FadeIn>
      <FadeIn direction="up" threshold={0.15}>
        <section>
          <h2 className="text-lg font-bold text-gray-950">Creating value beyond gas recovery</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            Our flare gas strategy is designed to deliver value to gas producers, industrial customers and the wider energy ecosystem by reducing gas wastage, unlocking new revenue opportunities, expanding access to reliable energy and supporting Nigeria’s gas-driven industrialisation.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            By combining commercial insight, infrastructure development, technical partnerships and flexible gas monetisation models, Gasplus is helping transform flare gas from a wasted resource into a platform for sustainable business growth.
          </p>
        </section>
      </FadeIn>
      <FadeIn direction="up" threshold={0.15} delay={140}>
        <ImageWithLoader src={flareAerial} alt="Second view of the refinery and gas infrastructure" loading="lazy" wrapperClassName="aspect-[960/388] w-full max-w-4xl rounded-sm" className="h-full w-full object-cover" />
      </FadeIn>
    </div>
  );
}

export default function Projects() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/" replace />;

  return (
    <div className="pt-[60px]">
      <div className="site-container pt-3">
        <div className="lg:mx-[3.8%]">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1 text-xs text-gray-600">
          <Link to="/" className="font-medium text-[#4E8A2F] hover:underline">GasPlus Projects</Link>
          <ChevronRight aria-hidden="true" className="h-3 w-3" />
          <span aria-current="page" className="truncate">{project.title}</span>
        </nav>
        </div>
      </div>
      <ImageWithLoader
        src={project.heroImage}
        alt=""
        loading="eager"
        wrapperClassName="h-[190px] w-full sm:h-[280px] lg:h-[340px]"
        className="h-full w-full object-cover"
      />
      <main className="site-container py-6 font-euclid font-light sm:py-8">
        <div className="lg:mx-[3.8%]">
          <FadeIn direction="up" threshold={0.2}>
            <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">{project.title}</h1>
            <Button
              onClick={() => navigate("/contact")}
              className="!mt-6 !rounded !px-4 !py-2 !text-xs"
            >
              Contact Gasplus
            </Button>
          </FadeIn>
          <div className="mt-8 max-w-4xl">
          {project.slug === "flare-gas-recovery" ? (
            <FlareGasContent project={project} />
          ) : (
            <FadeIn direction="up" threshold={0.15} delay={100}>
              <section>
                <h2 className="font-display text-[32px] font-semibold leading-[36px] tracking-[-1px] text-[#333333]">{project.intro}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{project.description}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{project.details}</p>
              </section>
            </FadeIn>
          )}
          </div>
        </div>
      </main>
      <OtherProjects currentSlug={project.slug} />
    </div>
  );
}
