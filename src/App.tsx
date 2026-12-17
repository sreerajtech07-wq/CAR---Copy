import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import { FlowBackground } from "./components/common/FlowBackground";
import { StudioParticleBackground } from "./components/common/StudioParticleBackground";
import { CinematicScroll } from "./components/common/CinematicScroll";
import { Navbar } from "./components/common/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { StatsSection } from "./components/sections/StatsSection";

const CursorEffect = lazy(() =>
  import("./components/common/CursorEffect").then((m) => ({ default: m.CursorEffect }))
);
const StudioMarqueeGallery = lazy(() =>
  import("./components/sections/StudioMarqueeGallery").then((m) => ({ default: m.StudioMarqueeGallery }))
);
const ServicesSection = lazy(() =>
  import("./components/sections/ServicesSection").then((m) => ({ default: m.ServicesSection }))
);
const BeforeAfter = lazy(() =>
  import("./components/sections/BeforeAfter").then((m) => ({ default: m.BeforeAfter }))
);
const AllServicesSection = lazy(() =>
  import("./components/sections/AllServicesSection").then((m) => ({ default: m.AllServicesSection }))
);
const FAQSection = lazy(() =>
  import("./components/sections/FAQSection").then((m) => ({ default: m.FAQSection }))
);
const GoogleReviews = lazy(() =>
  import("./components/sections/GoogleReviews").then((m) => ({ default: m.GoogleReviews }))
);
const FinalCTA = lazy(() =>
  import("./components/sections/FinalCTA").then((m) => ({ default: m.FinalCTA }))
);
const BookingSection = lazy(() =>
  import("./components/sections/BookingSection").then((m) => ({ default: m.BookingSection }))
);
const Footer = lazy(() =>
  import("./components/sections/Footer").then((m) => ({ default: m.Footer }))
);
const BookingModal = lazy(() =>
  import("./components/common/BookingModal").then((m) => ({ default: m.BookingModal }))
);
const FloatingWhatsApp = lazy(() =>
  import("./components/common/FloatingWhatsApp").then((m) => ({ default: m.FloatingWhatsApp }))
);
const CookieConsent = lazy(() =>
  import("./components/common/CookieConsent").then((m) => ({ default: m.CookieConsent }))
);

export const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [belowFoldReady, setBelowFoldReady] = useState<boolean>(
    () => typeof window !== "undefined" && Boolean(window.location.hash)
  );
  const belowFoldSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (belowFoldReady) return;
    let active = true;
    const unlock = () => {
      if (!active) return;
      active = false;
      setBelowFoldReady(true);
    };

    const onScroll = () => {
      if (window.scrollY > 40) unlock();
    };
    const onHashOrKeyOrPointer = () => unlock();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", unlock, { passive: true, once: true });
    window.addEventListener("touchstart", unlock, { passive: true, once: true });
    window.addEventListener("pointerdown", onHashOrKeyOrPointer, { passive: true, once: true });
    window.addEventListener("keydown", onHashOrKeyOrPointer, { passive: true, once: true });
    window.addEventListener("hashchange", onHashOrKeyOrPointer, { once: true });

    let observer: IntersectionObserver | undefined;
    if (belowFoldSentinelRef.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) unlock();
        },
        { rootMargin: "900px 0px" }
      );
      observer.observe(belowFoldSentinelRef.current);
    }

    return () => {
      active = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("pointerdown", onHashOrKeyOrPointer);
      window.removeEventListener("keydown", onHashOrKeyOrPointer);
      window.removeEventListener("hashchange", onHashOrKeyOrPointer);
      observer?.disconnect();
    };
  }, [belowFoldReady]);

  return (
    <div className="studio-atmosphere relative min-h-screen text-studio-ink selection:bg-brand-red selection:text-white antialiased overflow-x-hidden">
      {/* Cursor and single shared atmospheric background system */}
      {belowFoldReady && (
        <Suspense fallback={null}>
          <CursorEffect />
        </Suspense>
      )}
      <FlowBackground />
      <StudioParticleBackground className="fixed inset-0 pointer-events-none z-0" density="medium" opacity={0.85} />

      {/* Fixed Ambient Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 film-grain opacity-5" />

      {/* Global Navigation */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      <main className="relative z-10">
        <CinematicScroll />

        {/* 01. CINEMATIC HERO */}
        <HeroSection />

        {/* 02. WHY CHOOSE US - Unified proof and studio standards */}
        <StatsSection />

        <div ref={belowFoldSentinelRef} aria-hidden="true" />

        {/* Below-the-fold sections lazy-mounted on scroll/interaction/hash to minimize initial main-thread TBT */}
        {belowFoldReady ? (
          <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
            {/* 03. 3M OMR GALLERY - Studio Work in Motion */}
            <StudioMarqueeGallery />

            {/* 04. CORE SERVICES & TREATMENTS */}
            <ServicesSection />
            <BeforeAfter />
            <AllServicesSection />

            {/* 06. FREQUENTLY ASKED QUESTIONS */}
            <FAQSection />

            {/* 08. CUSTOMER REVIEWS */}
            <GoogleReviews />

            {/* 09. CTA / BOOKING */}
            <FinalCTA onOpenBooking={() => setIsBookingOpen(true)} />

            {/* 10. STUDIO BOOKING FORM */}
            <BookingSection />
          </Suspense>
        ) : (
          <div className="min-h-[600px]" aria-hidden="true" />
        )}
      </main>

      <Suspense fallback={null}>
        {/* Modern Minimalist Footer */}
        {belowFoldReady && <Footer />}

        {/* Multi-Step Booking Modal */}
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />
        )}

        {/* Intelligent Floating WhatsApp Access */}
        <FloatingWhatsApp />

        {/* Cookie & Data Privacy Transparency Banner */}
        {belowFoldReady && <CookieConsent />}
      </Suspense>
    </div>
  );
};

export default App;
