import React from "react";
import { BUSINESS } from "../data/business";
import {
  ShieldCheck,
  Award,
  Sparkles,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Droplets,
  Sun,
  Shield,
  Layers,
  Wrench,
  Compass,
} from "lucide-react";
import { Navbar, type NavLinkItem } from "../components/common/Navbar";
import { FloatingWhatsApp } from "../components/common/FloatingWhatsApp";
import { WhatsAppIcon } from "../components/common/Icons";

// Consistent WhatsApp configuration per requirements
const WHATSAPP_PHONE = "917601933555";
const WHATSAPP_DISPLAY = "+91 76019 33555";
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_PHONE}`;

// Helper to safely encode and generate service-specific WhatsApp URLs
const getServiceWhatsAppUrl = (message: string): string => {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
};

const GENERAL_SERVICES_MESSAGE =
  "Hi 3M Car Care Studio OMR, I would like to know more about your car care services. Please share the details and pricing.";

const WHATSAPP_URL = getServiceWhatsAppUrl(GENERAL_SERVICES_MESSAGE);

// Navigation links for the new Home Page matching original Navbar font & styling
const HOME_NAV_LINKS: readonly NavLinkItem[] = [
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "WHY CHOOSE US", href: "#why-us" },
  { label: "GALLERY", href: "#gallery" },
  { label: "LOCATION", href: "#contact" },
];

// Authentic 3M brand red text component
const Brand3MText: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`text-[#FF4D54] font-bold ${className}`}>3M</span>
);

// Services verified from existing website structure with service-specific WhatsApp messages
interface StudioService {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: string;
  readonly whatsappMessage: string;
  readonly icon: React.FC<{ className?: string }>;
}

const SERVICES: readonly StudioService[] = [
  {
    id: "ceramic-coating",
    title: "3M Ceramic Coating",
    badge: "OPTICAL GLOSS & HYDROPHOBIC",
    description:
      "Ultra-hydrophobic SiO2 optical gloss shell providing multi-year paint protection, chemical resistance, and high-gloss depth.",
    features: [
      "SiO2 Optical High-Gloss Shell",
      "Hydrophobic Water Beading",
      "Chemical & Oxidation Resistance",
    ],
    image: "/3mgallery/ceramic_coating.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I am interested in 3M Ceramic Coating. Please share the details and pricing.",
    icon: Droplets,
  },
  {
    id: "graphene-coating",
    title: "3M Graphene Coating",
    badge: "ADVANCED MATRIX SHIELD",
    description:
      "Advanced graphene matrix infusion delivering high thermal dissipation, antistatic dust repellency, and heavy-duty water-spot prevention.",
    features: [
      "2D Carbon Graphene Matrix",
      "High Thermal Dissipation",
      "Antistatic Dust Repellency",
    ],
    image: "/3mgallery/graphene_coating.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I am interested in 3M Graphene Coating. Please share the details and pricing.",
    icon: Sparkles,
  },
  {
    id: "ppf",
    title: "3M PPF (Paint Protection Film)",
    badge: "SELF-HEALING PHYSICAL ARMOR",
    description:
      "Self-healing thermoplastic polyurethane (TPU) barrier protecting high-impact zones against rock chips, scratches, and harsh road debris.",
    features: [
      "3M Scotchgard™ TPU Film",
      "Heat-Activated Self-Healing",
      "Stone-Chip & Scratch Barrier",
    ],
    image: "/3mgallery/IMG-20260921-WA0044.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I would like to know more about 3M Paint Protection Film (PPF). Please share the available options and pricing.",
    icon: Shield,
  },
  {
    id: "sun-film",
    title: "3M Sun Film",
    badge: "SOLAR HEAT & UV REJECTION",
    description:
      "Premium automotive solar rejection films blocking up to 99% UV rays and heavy infrared heat to maintain a cool, protected cabin.",
    features: [
      "Up to 99% UV Ray Rejection",
      "High Infrared Heat Shield",
      "Non-Metallized Zero Signal Loss",
    ],
    image: "/3mgallery/sunfilm1.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I would like to know more about 3M Sun Film. Please share the available options and pricing.",
    icon: Sun,
  },
  {
    id: "anti-glare-film",
    title: "3M Anti-Glare Film",
    badge: "OPTICAL CLARITY & NIGHT VISION",
    description:
      "Specialized optical clarity film designed to diffuse headlight glare, reduce eye strain during night driving, and optimize interior screen visibility.",
    features: [
      "Night Driving Glare Diffusion",
      "High Optical Transparency",
      "Eye Strain Reduction",
    ],
    image: "/3mgallery/sunfilm3.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I would like to know more about 3M Anti-Glare Film. Please share the available options and pricing.",
    icon: Compass,
  },
  {
    id: "car-detailing",
    title: "Car Detailing & Paint Correction",
    badge: "MACHINE SURFACE RESTORATION",
    description:
      "Multi-stage rotary and dual-action compounding to eliminate swirl marks, spider webbing, holograms, and clearcoat paint oxidation.",
    features: [
      "Multi-Stage Swirl Elimination",
      "Clear Coat Density Preserved",
      "Showroom Gloss Restoration",
    ],
    image: "/3mgallery/IMG-20260921-WA0043.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I am interested in your car detailing services. Please share the details and pricing.",
    icon: Wrench,
  },
  {
    id: "borophene-coating",
    title: "3M Borophene Coating",
    badge: "2D NANOTECH HARDNESS",
    description:
      "2D borophene nanotechnology engineered for extreme surface hardness, thermal stability, and coastal salt mist resistance.",
    features: [
      "2D Borophene Nanotechnology",
      "Extreme Surface Toughness",
      "OMR / ECR Saline Resistance",
    ],
    image: "/3mgallery/Videoshot_20260925_183630.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I would like to know more about 3M Borophene Coating. Please share the details and pricing.",
    icon: Award,
  },
  {
    id: "anti-rust",
    title: "3M Anti-Rust Underbody Coating",
    badge: "CHASSIS CORROSION DEFENSE",
    description:
      "Heavy-duty rubberized undercarriage barrier protecting chassis rails and floor pans against road salt, coastal moisture, and oxidation.",
    features: [
      "Heavy-Duty Cavity Wax Barrier",
      "High-Pressure Hydraulic Prep",
      "Coastal Humidity Defense",
    ],
    image: "/3mgallery/IMG-20260921-WA0049.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I would like to know more about 3M Car Undercoating. Please share the details and pricing.",
    icon: Layers,
  },
  {
    id: "additional-services",
    title: "Additional Detailing Services",
    badge: "COMPLETE INTERIOR & EXTERIOR CARE",
    description:
      "Complete studio sanitization featuring 3M GermKleen fabric extraction, leather conditioning, engine bay detailing, and touchless foam wash.",
    features: [
      "3M GermKleen Sanitization",
      "Leather & Vinyl Conditioning",
      "Touchless Snow Foam Wash",
    ],
    image: "/3mgallery/IMG-20260921-WA0051.webp",
    whatsappMessage:
      "Hi 3M Car Care Studio OMR, I am interested in your additional car detailing services. Please share the details and pricing.",
    icon: Sparkles,
  },
];

// Why choose us items reflecting authentic studio standards
interface StudioStrength {
  readonly title: string;
  readonly description: string;
  readonly badge: string;
}

const STRENGTHS: readonly StudioStrength[] = [
  {
    title: "100% Authentic 3M Materials",
    description:
      "We exclusively use authentic, factory-sealed 3M coatings, films, and compounds. Every service is backed by verifiable studio standards with zero chemical dilution.",
    badge: "GENUINE 3M PRODUCTS",
  },
  {
    title: "Dust-Controlled Cleanroom Bays",
    description:
      "All ceramic coatings, graphene treatments, and PPF installations are executed inside dedicated, climate-managed bays with filtered air to prevent airborne dust contamination.",
    badge: "FILTERED ENCLOSURE",
  },
  {
    title: "Certified Master Detailing Craftsmen",
    description:
      "Our technicians are factory-trained to follow stringent 3M application protocols, gauge-measured paint correction, and precision knife-less tape installation.",
    badge: "TRAINED SPECIALISTS",
  },
  {
    title: "Formulated for Coastal Chennai (OMR & ECR)",
    description:
      "Chennai's coastal humidity, sea salt mist, and extreme UV rays rapidly degrade factory paint. Our treatments are specifically selected to withstand coastal oxidation.",
    badge: "COASTAL CLIMATE SHIELD",
  },
  {
    title: "Transparent Assessment & Honest Service",
    description:
      "We measure your clearcoat thickness with digital gauges before recommending any service. No inflated hardness numbers, no fake warranties, and no unneeded upsells.",
    badge: "HONEST CONSULTATION",
  },
];

// Curated authentic gallery images from studio vault
interface GalleryItem {
  readonly url: string;
  readonly title: string;
  readonly category: string;
  readonly alt: string;
}

const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    url: "/3mgallery/ceramic_coating.webp",
    title: "3M Ceramic Coating Precision",
    category: "Ceramic Coating",
    alt: "3M Ceramic Coating high gloss finish on sedan at 3M Car Care Studio OMR",
  },
  {
    url: "/3mgallery/graphene_coating.webp",
    title: "3M Graphene Matrix Shield",
    category: "Graphene Matrix",
    alt: "3M Graphene Coating reflection and hydrophobic barrier at 3M Car Care Studio OMR",
  },
  {
    url: "/3mgallery/IMG-20260921-WA0044.webp",
    title: "3M Scotchgard™ PPF Installation",
    category: "Paint Protection Film",
    alt: "3M Paint Protection Film panel application at 3M Car Care Studio OMR",
  },
  {
    url: "/3mgallery/sunfilm1.webp",
    title: "3M Automotive Solar Control Film",
    category: "Sun Film",
    alt: "3M Sun Film window heat rejection installation at 3M Car Care Studio OMR",
  },
  {
    url: "/3mgallery/IMG-20260921-WA0043.webp",
    title: "Multi-Stage Paint Correction",
    category: "Precision Detailing",
    alt: "Machine paint correction and swirl removal at 3M Car Care Studio OMR",
  },
  {
    url: "/3mgallery/Videoshot_20260925_183630.webp",
    title: "Studio Lighting Final Inspection",
    category: "Completed Treatment",
    alt: "Luxury vehicle after complete 3M protection inside OMR studio bay",
  },
];

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E2E8F0] selection:bg-[#ED1C24] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. SHARED AUTHENTIC NAVBAR (EXACT REUSE OF INDEX PAGE NAVBAR)
      ───────────────────────────────────────────────────────────── */}
      <Navbar
        isWhatsAppOnly={true}
        whatsappUrl={WHATSAPP_URL}
        brandHref="#hero"
        links={HOME_NAV_LINKS}
      />

      <main>
        {/* ─────────────────────────────────────────────────────────────
            2. HERO SECTION
        ───────────────────────────────────────────────────────────── */}
        <section
          id="hero"
          className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-white/10"
        >
          {/* Authentic High-Resolution Automotive Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="/3mgallery/IMG-20260921-WA0044.webp"
              alt="3M Car Care Studio OMR detailing bay"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            {/* Multi-layered dark vignette for high contrast & text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/75" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-transparent to-transparent opacity-60" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-36 w-full">
            <div className="max-w-3xl space-y-6 sm:space-y-8">
              {/* Studio Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#ED1C24] animate-pulse" />
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-neutral-300">
                  AUTHORIZED 3M CAR CARE STUDIO • OMR CHENNAI
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
                  <Brand3MText /> CAR CARE STUDIO OMR
                  <span className="block text-xl sm:text-2xl md:text-3xl text-neutral-300 font-bold mt-3 tracking-normal">
                    PREMIUM AUTOMOTIVE CARE & ADVANCED PROTECTION
                  </span>
                </h1>
              </div>

              {/* Professional Description */}
              <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed max-w-2xl">
                Chennai&apos;s authorized <Brand3MText /> Car Care Studio on Rajiv Gandhi Salai, OMR.
                Specializing in authentic 3M ceramic coatings, graphene matrix shields, self-healing
                PPF, solar heat rejection films, and precision paint restoration.
              </p>

              {/* Primary & Secondary Call to Actions - Both Direct WhatsApp */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={getServiceWhatsAppUrl(GENERAL_SERVICES_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#B5121B] hover:bg-[#D71920] active:scale-[0.98] text-white font-heading font-bold uppercase tracking-wider text-sm transition-all duration-200 shadow-xl shadow-red-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Explore Our Services on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
                  <span>Explore Our Services</span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] active:scale-[0.98] !text-[#052E16] font-heading font-extrabold uppercase tracking-wider text-sm transition-all duration-200 shadow-xl shadow-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Chat with 3M Car Care Studio OMR on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#052E16] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Trust Indicators Bar */}
              <div className="pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-neutral-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#ED1C24] shrink-0" />
                  <span>100% Genuine 3M</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ED1C24] shrink-0" />
                  <span>Cleanroom Bays</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#ED1C24] shrink-0" />
                  <span>Certified Applicators</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#ED1C24] shrink-0" />
                  <span>Mon – Sun: 9:30 AM – 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            3. ABOUT SECTION
        ───────────────────────────────────────────────────────────── */}
        <section id="about" className="py-20 sm:py-28 bg-[#0D0D10] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Business Story & Craft */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                  <span className="font-mono text-xs uppercase font-semibold tracking-wider text-[#FF4D54]">
                    ABOUT 3M CAR CARE STUDIO OMR
                  </span>
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                  CRAFTSMANSHIP, PRECISION & VERIFIABLE <Brand3MText /> PROTECTION
                </h2>

                <div className="space-y-4 text-neutral-300 text-base sm:text-lg leading-relaxed">
                  <p>
                    Conveniently located at 3/452E, Rajiv Gandhi Salai, Mettukuppam (opposite AKDR
                    Golf Village), <Brand3MText /> Car Care Studio OMR delivers factory-standard
                    detailing and comprehensive surface preservation for car owners across Chennai.
                  </p>
                  <p>
                    Chennai&apos;s coastal environment—characterized by relentless solar heat, high
                    ambient humidity, and corrosive sea-salt air from the Bay of Bengal corridor—severely
                    stresses vehicle clearcoats, trims, and underbodies. Our studio exclusively uses
                    authentic, factory-backed 3M formulations engineered specifically to resist coastal
                    oxidation and thermal degradation.
                  </p>
                  <p>
                    Every vehicle enters an enclosed, dust-controlled cleanroom bay and undergoes
                    thorough surface decontamination, precision multi-stage paint correction under
                    color-corrected LED tunnels, and meticulous product application by trained master
                    technicians.
                  </p>
                </div>

                {/* Key Studio Credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
                    <div className="flex items-center gap-2 font-heading font-bold text-white text-sm uppercase">
                      <ShieldCheck className="w-4 h-4 text-[#ED1C24]" />
                      <span>Authentic Formulations</span>
                    </div>
                    <p className="text-xs text-neutral-400">
                      Zero unverified chemicals. 100% genuine 3M materials with verifiable manufacturer backing.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
                    <div className="flex items-center gap-2 font-heading font-bold text-white text-sm uppercase">
                      <Sparkles className="w-4 h-4 text-[#ED1C24]" />
                      <span>Cleanroom Facility</span>
                    </div>
                    <p className="text-xs text-neutral-400">
                      Dedicated enclosed application bays with filtered air flow to eliminate airborne particles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Studio Image & Hours Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                  <img
                    src="/3mgallery/IMG-20260921-WA0050.webp"
                    alt="3M Car Care Studio OMR cleanroom detailing bay"
                    className="w-full h-80 sm:h-96 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 space-y-1">
                    <p className="font-heading font-bold text-sm text-white uppercase">
                      3M CAR CARE STUDIO • METTUKUPPAM, OMR
                    </p>
                    <p className="text-xs font-mono text-neutral-300">
                      Opposite AKDR Golf Village, Rajiv Gandhi Salai, Chennai
                    </p>
                  </div>
                </div>

                {/* Studio Schedule & Direct WhatsApp prompt */}
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-heading font-semibold text-neutral-300 uppercase">
                      Studio Operating Hours
                    </span>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
                      OPEN 7 DAYS
                    </span>
                  </div>
                  <div className="space-y-1 font-mono text-xs text-neutral-300">
                    <p className="flex justify-between py-1 border-b border-white/5">
                      <span>Monday – Sunday:</span>
                      <span className="text-white font-bold">9:30 AM – 8:00 PM</span>
                    </p>
                    <p className="flex justify-between py-1">
                      <span>Direct WhatsApp Support:</span>
                      <span className="text-white font-bold">{WHATSAPP_DISPLAY}</span>
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] active:scale-[0.98] !text-[#052E16] font-heading font-bold uppercase text-xs tracking-wider transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-[#052E16] shrink-0" aria-hidden="true" />
                    <span>Chat With Studio Team</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            4. SERVICES SECTION (DIRECT WHATSAPP ENQUIRY NAVIGATION)
        ───────────────────────────────────────────────────────────── */}
        <section id="services" className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-[#FF4D54]">
                  OFFICIAL 3M TREATMENTS
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                OUR DETAILING & PROTECTION SERVICES
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 font-normal">
                Authentic 3M automotive treatments designed for long-lasting paint defense, solar heat
                rejection, and deep optical clarity. Enquire directly on WhatsApp below.
              </p>
            </div>

            {/* 9 Services Responsive Grid - All direct WhatsApp enquiries */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {SERVICES.map((service) => {
                const IconComponent = service.icon;
                const serviceWhatsAppUrl = getServiceWhatsAppUrl(service.whatsappMessage);

                return (
                  <article
                    key={service.id}
                    className="flex flex-col rounded-xl bg-[#0D0D10] border border-white/10 overflow-hidden hover:border-white/25 transition-all duration-200 group"
                  >
                    {/* Image Preview */}
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-black">
                      <img
                        src={service.image}
                        alt={`${service.title} at 3M Car Care Studio OMR`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-black/30" />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center px-2.5 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono uppercase font-semibold tracking-wider text-[#FF4D54] border border-white/10">
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4 text-[#ED1C24]" />
                          <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white group-hover:text-neutral-100">
                            {service.title}
                          </h3>
                        </div>

                        <p className="text-sm text-neutral-300 leading-relaxed">
                          {service.description}
                        </p>

                        {/* Bullet Highlights */}
                        <ul className="space-y-1.5 pt-2 border-t border-white/5">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#ED1C24] shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Direct WhatsApp Service Enquiry CTA - No internal page navigation */}
                      <div className="pt-2">
                        <a
                          href={serviceWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:!text-[#052E16] border border-[#25D366]/30 hover:border-[#25D366] font-heading font-bold uppercase text-xs tracking-wider transition-all duration-200 group/btn shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                          aria-label={`Enquire about ${service.title} on WhatsApp`}
                        >
                          <span className="flex items-center gap-2">
                            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                            <span>Enquire on WhatsApp</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-current transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Quick Consultation Callout */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-red-950/30 via-white/5 to-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white">
                  Need Help Choosing the Right Protection?
                </h3>
                <p className="text-sm text-neutral-300">
                  Connect with our studio team on WhatsApp for honest guidance based on your car model and driving conditions.
                </p>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] active:scale-[0.98] !text-[#052E16] font-heading font-extrabold uppercase text-xs tracking-wider transition-all shadow-lg shadow-black/40"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#052E16] shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            5. WHY CHOOSE US SECTION
        ───────────────────────────────────────────────────────────── */}
        <section
          id="why-us"
          className="py-20 sm:py-28 bg-[#0D0D10] border-b border-white/10"
        >
          {/* Internal anchor for PROTECTION navbar link */}
          <div id="protection" className="scroll-mt-24" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-[#FF4D54]">
                  STUDIO STANDARDS
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                WHY CHOOSE 3M CAR CARE STUDIO OMR
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 font-normal">
                Verifiable standards, certified technicians, and genuine 3M materials engineered for
                Chennai&apos;s demanding automotive environment.
              </p>
            </div>

            {/* Strengths Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {STRENGTHS.map((strength, index) => (
                <div
                  key={index}
                  className="p-6 sm:p-8 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-1 rounded bg-black/60 text-[10px] font-mono uppercase font-bold tracking-wider text-[#FF4D54] border border-white/10">
                      {strength.badge}
                    </span>
                    <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                      {strength.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Contact prompt card in grid */}
              <div className="p-6 sm:p-8 rounded-xl bg-gradient-to-br from-red-950/40 via-white/5 to-black border border-white/15 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-1 rounded bg-[#ED1C24]/20 text-[10px] font-mono uppercase font-bold tracking-wider text-red-300 border border-[#ED1C24]/40">
                    DIRECT ACCESS
                  </span>
                  <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                    Direct WhatsApp Support
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    Have questions about warranty periods, maintenance intervals, or paint correction? Talk directly to our technical team.
                  </p>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] !text-[#052E16] font-heading font-extrabold uppercase text-xs tracking-wider transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#052E16] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            6. GALLERY SECTION
        ───────────────────────────────────────────────────────────── */}
        <section id="gallery" className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-[#FF4D54]">
                  AUTHENTIC STUDIO WORK
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                STUDIO WORK VAULT
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 font-normal">
                A selection of real transformations and finished customer vehicles photographed inside
                our OMR cleanroom facility.
              </p>
            </div>

            {/* 6 Images Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-xl overflow-hidden bg-black border border-white/10 hover:border-white/30 transition-all duration-300 aspect-[16/10]"
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 p-3">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#B5121B] !text-white text-[10px] font-mono uppercase font-bold tracking-wider mb-1">
                      {item.category}
                    </span>
                    <p className="font-heading font-bold text-sm text-white uppercase truncate">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Link to Full Dedicated Gallery */}
            <div className="text-center pt-4">
              <a
                href="/gallery.html"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-semibold uppercase text-xs tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
              >
                <span>View Full Studio Media Vault (60+ Photos)</span>
                <ExternalLink className="w-4 h-4 text-[#ED1C24]" />
              </a>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            7. CONTACT & LOCATION SECTION
        ───────────────────────────────────────────────────────────── */}
        <section id="contact" className="py-20 sm:py-28 bg-[#0D0D10] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-[#FF4D54]">
                  STUDIO LOCATION & WHATSAPP
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
                VISIT OUR STUDIO OR CHAT ON WHATSAPP
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 font-normal">
                Conveniently located on Rajiv Gandhi Salai (OMR), opposite AKDR Golf Village in
                Mettukuppam, Chennai.
              </p>
            </div>

            {/* Two-Column Studio Info & Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Studio Information Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 space-y-6">
                  {/* Address Block */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 font-heading font-bold text-white text-base uppercase">
                      <MapPin className="w-5 h-5 text-[#ED1C24]" />
                      <span>Studio Location</span>
                    </div>
                    <p className="text-neutral-300 text-sm leading-relaxed pl-7">
                      {BUSINESS.address.full}
                    </p>
                    <p className="text-xs font-mono text-neutral-400 pl-7">
                      Landmark: {BUSINESS.landmark}
                    </p>
                  </div>

                  {/* Hours Block */}
                  <div className="space-y-2 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2 font-heading font-bold text-white text-base uppercase">
                      <Clock className="w-5 h-5 text-[#ED1C24]" />
                      <span>Operating Hours</span>
                    </div>
                    <div className="pl-7 space-y-1 font-mono text-xs text-neutral-300">
                      <p className="flex justify-between">
                        <span>Monday – Sunday:</span>
                        <span className="text-white font-semibold">9:30 AM – 8:00 PM</span>
                      </p>
                      <p className="text-[11px] text-emerald-400">Open 7 days a week for consultations & treatments.</p>
                    </div>
                  </div>

                  {/* Direct WhatsApp Communication Block */}
                  <div className="space-y-3 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2 font-heading font-bold text-white text-base uppercase">
                      <WhatsAppIcon className="w-5 h-5 fill-[#25D366] shrink-0" />
                      <span>Direct WhatsApp Consultation</span>
                    </div>
                    <p className="text-xs text-neutral-300 pl-7 leading-relaxed">
                      WhatsApp is our primary communication channel. Message us to discuss treatment
                      options, share vehicle pictures, check slot availability, or get directions.
                    </p>
                    <div className="pl-7 pt-2 flex flex-col sm:flex-row gap-3">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] active:scale-[0.98] !text-[#052E16] font-heading font-extrabold uppercase text-xs tracking-wider transition-all shadow-lg shadow-black/40"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-[#052E16] shrink-0" aria-hidden="true" />
                        <span>Chat on WhatsApp: {WHATSAPP_DISPLAY}</span>
                      </a>

                      <a
                        href={BUSINESS.mapQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold uppercase text-xs tracking-wider transition-all"
                      >
                        <span>Open in Maps</span>
                        <ExternalLink className="w-4 h-4 text-[#ED1C24]" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Google Maps Embed Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.537206042319!2d80.23001667620262!3d12.937439183098869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c631f4a9e11%3A0x95d201f8ce08e478!2s3M%20Car%20Care%20Studio%20-%20Car%20Detailing%2C%20Ceramic%20Coating%20and%20PPF%2C%20OMR%2F%20ECR!5e0!3m2!1sen!2sin!4v1790042596353!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="3M Car Care Studio OMR Google Maps Location"
                  />
                </div>
                <p className="text-[11px] font-mono text-neutral-400 text-center">
                  Coordinates: 12.937434° N, 80.234888° E • Rajiv Gandhi Salai (OMR), Chennai
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─────────────────────────────────────────────────────────────
          8. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer id="footer" className="bg-[#050505] text-neutral-400 font-sans border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <img src="/3m.png" alt="3M" className="w-10 h-auto" width={40} height={40} />
                <span className="font-heading font-extrabold text-xl text-white uppercase tracking-wider">
                  <Brand3MText /> CAR CARE STUDIO OMR
                </span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
                Authorized automotive care & surface protection studio in Mettukuppam, OMR, Chennai.
                Specialized in genuine 3M ceramic coating, graphene coating, PPF, and solar control films.
              </p>
              <div className="pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 text-xs font-heading font-bold uppercase tracking-wider hover:bg-[#25D366] hover:!text-[#052E16] transition-all"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-4 space-y-3 font-heading text-xs font-semibold uppercase tracking-wider">
              <p className="text-white font-bold text-sm">Navigation</p>
              <ul className="space-y-2">
                <li>
                  <a href="/3mcarcare" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Studio
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-white transition-colors">
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a href="/gallery.html" className="hover:text-white transition-colors">
                    Media Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Studio Location
                  </a>
                </li>
              </ul>
            </div>

            {/* Location & Schedule Column */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <p className="text-white font-heading font-bold text-sm uppercase tracking-wider">
                Visit Us
              </p>
              <p className="text-neutral-400 leading-relaxed">
                3/452E, Rajiv Gandhi Salai, OMR, Mettukuppam, Chennai – 600097 (Opp. AKDR Golf Village)
              </p>
              <p className="font-mono text-neutral-300">
                Mon – Sun: 9:30 AM – 8:00 PM
              </p>
            </div>
          </div>

          {/* Bottom Copyright & Disclaimer */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
            <p>© 2026 3M Car Care Studio – OMR / ECR. All rights reserved.</p>
            <p className="text-[11px] text-center sm:text-right">
              3M and Scotchgard are registered trademarks of 3M Company.
            </p>
          </div>
        </div>
      </footer>

      {/* ─────────────────────────────────────────────────────────────
          9. REUSED SHARED FLOATING WHATSAPP BUTTON (OFFICIAL BRANDING)
      ───────────────────────────────────────────────────────────── */}
      <FloatingWhatsApp
        whatsappUrl={WHATSAPP_URL}
        ariaLabel={`Chat with 3M Car Care Studio OMR on WhatsApp (${WHATSAPP_DISPLAY})`}
      />
    </div>
  );
};

export default HomePage;
