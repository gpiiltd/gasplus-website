import LOGO from "../assets/images/logo.svg";
import { Button } from "./Button";
import { containerClass } from "../utils/constants";
import routeNames from "../routes/routes";
import { Link, useNavigate } from "react-router-dom";
import { FadeIn } from "./animations/Animations";

export default function Footer({ hideCta = false }: { hideCta?: boolean }) {
  const navigate = useNavigate();

  return (
    <footer className="relative w-full overflow-hidden bg-white">
      {/* Faint decorative squares */}
      <FadeIn direction="up" delay={100} duration={800} className="pointer-events-none absolute left-24 top-16 h-6 w-24 bg-[#6B9B45]/3 sm:left-40">
        <div className="h-full w-full" />
      </FadeIn>
      <FadeIn direction="up" delay={150} duration={800} className="pointer-events-none absolute left-4 top-28 h-10 w-10 bg-[#6B9B45]/3">
        <div className="h-full w-full" />
      </FadeIn>
      <FadeIn direction="up" delay={200} duration={800} className="pointer-events-none absolute left-1/3 top-6 h-14 w-14 bg-[#6B9B45]/3">
        <div className="h-full w-full" />
      </FadeIn>
      <FadeIn direction="up" delay={250} duration={800} className="pointer-events-none absolute left-1/2 top-28 h-4 w-24 -translate-x-1/2 bg-[#6B9B45]/10">
        <div className="h-full w-full" />
      </FadeIn>
      <FadeIn direction="up" delay={300} duration={800} className="pointer-events-none absolute right-1/3 top-16 h-4 w-24 bg-[#6B9B45]/10">
        <div className="h-full w-full" />
      </FadeIn>

      {/* Footer content */}
      <div className={`${containerClass} relative z-10 mb-12 pb-[17.5px] pt-1 sm:pt-3`}>
        <a href="/" className="mb-4 inline-flex items-center" aria-label="GasPlus home">
          <img src={LOGO} alt="Gasplus Logo" width={64} height={64} className="h-16 w-16" />
        </a>

        <div className={`grid grid-cols-1 gap-8 sm:grid-cols-2 ${hideCta ? "lg:grid-cols-[minmax(150px,0.9fr)_minmax(180px,0.9fr)_minmax(300px,1.6fr)]" : "lg:grid-cols-[minmax(0,2.4fr)_minmax(150px,0.9fr)_minmax(180px,0.9fr)_minmax(300px,1.6fr)]"} lg:gap-10`}>
          {!hideCta && <div className="lg:pr-8">
            <h2 className="max-w-[510px] text-[30px] font-semibold leading-[1.1] text-gray-900">
              Ready to secure a reliable power supply for your operations?
            </h2>
            <Button
              onClick={() => navigate(`/${routeNames.contact}`)}
              className="mt-4 px-5"
            >
              Contact Us
            </Button>
          </div>}

          <div className="text-base text-gray-700">
            <p className="font-semibold text-gray-900">Company</p>
            <ul className="mt-1 flex flex-col items-start gap-2">
              <li>
                <Link to={`/${routeNames.about}#team`} className="text-base font-normal text-[#333333] underline underline-offset-2 hover:text-green-700">
                  GasPlus Executives
                </Link>
              </li>
              <li>
                <Link to={`/${routeNames.about}#energy-solutions`} className="text-base font-normal text-[#333333] underline underline-offset-2 hover:text-green-700">
                  GasPlus Energy Solutions
                </Link>
              </li>
              <li>
                <Link to={`/#projects-section-heading`} className="text-base font-normal text-[#333333] underline underline-offset-2 hover:text-green-700">
                  GasPlus Projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-base text-gray-700">
            <p className="font-semibold text-gray-900">Legal</p>
            <div className="mt-1 flex flex-col items-start gap-2">
              <Link to={`/${routeNames.privacy_policy}`} className="text-base font-normal text-[#333333] underline underline-offset-2 hover:text-green-700">
                Privacy Policy
              </Link>
              <Link to={`/${routeNames.terms_of_use}`} className="text-base font-normal text-[#333333] underline underline-offset-2 hover:text-green-700">
                Terms of Service
              </Link>
            </div>
          </div>

          <div className="text-base text-gray-700">
            <p className="font-semibold text-gray-900">Contact</p>
            <a
              href="https://maps.google.com/?q=Block%20105%2C%20Ibukun%20House%2C%20No8%2C%20Baderinwa%20Alabi%20Street%2C%20Lekki%20Phase%201%2C%20Lekki%20Lagos"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-base text-[#333333] underline underline-offset-2 hover:text-green-700"
            >
              Block 105, Ibukun House, No8, Baderinwa Alabi Street, Lekki Phase 1, Lekki Lagos
            </a>
            <div className="mt-2 flex flex-col items-start gap-2">
              <a href="tel:+2348134288922" className="text-base text-[#333333] underline underline-offset-2 hover:text-green-700">+234 813 428 8922</a>
              <a href="mailto:info@gasplus.ng" className="text-base text-[#333333] underline underline-offset-2 hover:text-green-700">info@gasplus.ng</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative mx-auto mt-7 border-t border-gray-200 py-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="order-2 text-sm text-gray-700">
              2026 Gasplus. All right reserved.
            </p>
            <div className="order-1 flex items-center gap-6 text-sm text-gray-700">
              <a
                href="https://www.linkedin.com/company/gasplus-synergy-limited-gsl/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GasPlus Synergy Limited on LinkedIn (opens in a new tab)"
                className="inline-flex shrink-0 items-center rounded transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0">
                  <rect width="24" height="24" rx="4" fill="#3B82F6" />
                  <path fill="#fff" d="M7.1 9.6h2.3V17H7.1V9.6Zm1.15-3.7a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66ZM10.9 9.6h2.2v1c.3-.58 1.05-1.2 2.17-1.2 2.32 0 2.75 1.52 2.75 3.5V17h-2.3v-3.7c0-.88-.02-2.02-1.23-2.02-1.23 0-1.42.96-1.42 1.95V17h-2.3V9.6h.13Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 inline-flex cursor-pointer items-center gap-1 bg-transparent p-0 text-sm font-semibold text-primary underline underline-offset-2 transition-colors hover:text-green-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <path d="M10 16V4m0 0L5 9m5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to top
      </button>

      {/* Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[170px] select-none overflow-hidden md:h-[230px]"
      >
        <p className="absolute bottom-[-0.2em] left-[-0.06em] top-auto origin-bottom scale-y-90 whitespace-nowrap font-sora text-[clamp(3rem,23vw,9rem)] font-extrabold leading-none tracking-[-0.04em] text-gray-100 sm:bottom-[-0.28em] sm:text-[12rem] md:text-[23vw]">
          GASPLUS
        </p>
      </div>
    </footer>
  );
}
