import { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface FooterProps {
  onGetInTouch: () => void;
}

type LegalTopic = 'privacy' | 'terms' | null;

export function Footer({ onGetInTouch }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);

  useEffect(() => {
    if (!legalModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [legalModal]);

  return (
    <>
      <footer id="contact" className="relative overflow-hidden bg-[#060608] text-white">
        {/* Top full-width hairline */}
        <div className="border-t border-white/[0.08]">
          <div className="mx-auto max-w-[1200px] border-x border-white/[0.07] px-6 py-14 md:px-10 md:py-20">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
              {/* Col 1: Tagline + Orange Get in Touch CTA */}
              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:pr-6">
                <p className="font-display text-2xl leading-[1.3] font-semibold text-white">
                  Powering Autonomous Innovation{' '}
                  <svg
                    className="ml-1 inline-block h-4 w-4 -translate-y-0.5 text-[#ff5e2b]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="2.5" />
                    <path d="M5 5l4 4M19 5l-4 4M5 19l4-4M19 19l-4-4" />
                  </svg>
                </p>

                <p className="max-w-[300px] text-sm leading-[1.6] text-white/55">
                  With REUDE, autonomy isn&rsquo;t just advanced&mdash;it&rsquo;s engineered.
                </p>

                <button
                  type="button"
                  onClick={onGetInTouch}
                  className="group mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ff5e2b] px-5 py-2.5 text-sm font-semibold text-[#0a0a0c] transition duration-200 hover:bg-[#ff7245]"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Col 2: COMPANY */}
              <div className="flex flex-col gap-4 lg:col-span-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#d97745] uppercase">Company</p>
                <ul className="flex flex-col gap-2.5">
                  <li>
                    <a href="#/products" className="text-sm text-white/70 transition hover:text-white">
                      Products
                    </a>
                  </li>
                  <li>
                    <a href="#/about-us" className="text-sm text-white/70 transition hover:text-white">
                      About us
                    </a>
                  </li>
                  <li>
                    <a href="#/insights" className="text-sm text-white/70 transition hover:text-white">
                      Insights
                    </a>
                  </li>
                  <li>
                    <a href="#/contact" className="text-sm text-white/70 transition hover:text-white">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Col 3: ADDRESS */}
              <div className="flex flex-col gap-4 lg:col-span-3">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#d97745] uppercase">Address</p>
                <a
                  href="https://maps.app.goo.gl/w6nzXGDxATsEcbH47"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex max-w-[260px] items-start gap-2.5 text-sm leading-[1.6] text-white/70 transition hover:text-white"
                >
                  <svg
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 fill-[#d97745] transition group-hover:fill-[#ff5e2b]"
                    viewBox="0 0 256 256"
                    aria-hidden="true"
                  >
                    <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
                  </svg>
                  <span>
                    No.1, Nehru Street, Vasantham Nagar, Avadi Kamarajnagar, Poonamallee, Tiruvallur &ndash; 600071,
                    Tamil Nadu, India
                  </span>
                </a>
              </div>

              {/* Col 4: CONTACT + Follow us */}
              <div className="flex flex-col gap-4 lg:col-span-3">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#d97745] uppercase">Contact</p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="mailto:business@reude.tech"
                    className="group flex items-center gap-2.5 text-sm text-white/75 transition hover:text-white"
                  >
                    <svg
                      className="h-[18px] w-[18px] shrink-0 fill-[#d97745] transition group-hover:fill-[#ff5e2b]"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M104,152a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H96A8,8,0,0,1,104,152Zm136-36v60a16,16,0,0,1-16,16H136v32a8,8,0,0,1-16,0V192H32a16,16,0,0,1-16-16V116A60.07,60.07,0,0,1,76,56h76V24a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H168V56h12A60.07,60.07,0,0,1,240,116ZM120,176V116a44,44,0,0,0-88,0v60Zm104-60a44.05,44.05,0,0,0-44-44H168v72a8,8,0,0,1-16,0V72H116.75A59.86,59.86,0,0,1,136,116v60h88Z" />
                    </svg>
                    <span>business@reude.tech</span>
                  </a>
                  <a
                    href="tel:+916384667822"
                    className="group flex items-center gap-2.5 text-sm text-white/75 transition hover:text-white"
                  >
                    <svg
                      className="h-[18px] w-[18px] shrink-0 fill-[#d97745] transition group-hover:fill-[#ff5e2b]"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" />
                    </svg>
                    <span>+91 63846 67822</span>
                  </a>
                </div>

                <div className="mt-3 flex flex-col gap-2.5">
                  <p className="text-xs text-white/45">Follow us</p>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="group inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10"
                    >
                      <svg
                        className="h-5 w-5 fill-white/55 transition group-hover:fill-white"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.x.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      className="group inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10"
                    >
                      <svg
                        className="h-5 w-5 fill-white/55 transition group-hover:fill-white"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="group inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10"
                    >
                      <svg
                        className="h-5 w-5 fill-white/55 transition group-hover:fill-white"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Copyright & Legal Strip */}
        <div className="border-t border-white/[0.08]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-x border-white/[0.07] px-6 py-5 text-xs text-white/45 md:px-10">
            <p>&copy; 2026 REUDE Technologies Private Limited. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer bg-transparent transition hover:text-white/85"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">&bull;</span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer bg-transparent transition hover:text-white/85"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Giant Wordmark Showcase with Fine Grid + Restrained Ambient Tone */}
        <div className="border-t border-white/[0.08]">
          <div className="relative mx-auto flex max-w-[1200px] items-center justify-center overflow-hidden border-x border-white/[0.07] px-6 py-12 md:px-10 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255, 94, 43, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 94, 43, 0.07) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                WebkitMaskImage: 'radial-gradient(ellipse 75% 85% at 50% 50%, black 35%, transparent 100%)',
                maskImage: 'radial-gradient(ellipse 75% 85% at 50% 50%, black 35%, transparent 100%)'
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 75% at 50% 45%, rgba(255, 94, 43, 0.16) 0%, rgba(229, 99, 42, 0.04) 50%, transparent 78%)'
              }}
            />

            <div className="relative z-10 flex w-full max-w-[780px] justify-center">
              <img
                src="/assets/logo-footer.png"
                alt="REUDE Technologies"
                className="aspect-[3.3625] w-full object-contain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#060608]/25 via-50% to-[#060608]/95"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Formal Legal Info Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#0d0d10] p-6 text-white shadow-2xl sm:p-8"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close legal dialog"
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-semibold tracking-wider text-[#ff5e2b] uppercase">
              REUDE Technologies Private Limited
            </span>
            <h3 id="legal-modal-title" className="font-display mt-2 text-2xl font-semibold">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    REUDE Technologies collects contact and demonstration inquiry details solely to coordinate flight
                    demonstrations, technical evaluations, and enterprise support.
                  </p>
                  <p>
                    Submitted information is never sold to third parties. For data inquiries or deletion requests,
                    contact{' '}
                    <a href="mailto:business@reude.tech" className="text-[#ff5e2b] underline">
                      business@reude.tech
                    </a>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All UAV platforms, patented mechanisms (including GAPs and STINGRAEY, Trademark No. 6187029),
                    telemetry analytics (CompliqAI, RotriX), and hardware designs (DynoX, Canopus) remain proprietary
                    intellectual property of REUDE Technologies Private Limited.
                  </p>
                  <p>
                    Technical specifications are subject to mission configuration and regional aviation compliance
                    standards.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
