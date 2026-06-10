import { Layout } from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SERVICE_PRICES } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Check,
  ChevronRight,
  Droplets,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Reusable Section Title ─── */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="font-display text-3xl md:text-4xl font-bold text-center mb-12"
    >
      {children}
    </motion.h2>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(0,217,255,0.12) 0%, transparent 60%), #0a0a0a",
        }}
      />

      {/* Animated foam particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: static fixed-length array
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${20 + Math.random() * 60}px`,
              height: `${20 + Math.random() * 60}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: "rgba(0, 217, 255, 0.15)",
              filter: "blur(12px)",
              animation: `float ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left space-y-6"
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              India&apos;s First <span className="neon-text">Interactive</span>{" "}
              Foam Wash Experience
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
              Professional detailing meets interactive foam fun. Serving
              Chandigarh, Mohali &amp; Panchkula.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/booking" data-ocid="hero.book_now.button">
                <Button
                  size="lg"
                  className="bg-[#00D9FF] text-black font-bold hover:bg-[#00D9FF]/90 shadow-neon-glow animate-glowPulse w-full sm:w-auto"
                >
                  Book Now
                </Button>
              </Link>
              <Link to="/services" data-ocid="hero.see_services.button">
                <Button
                  size="lg"
                  variant="outline"
                  className="glass-card text-white hover:bg-white/10 border-white/20 w-full sm:w-auto"
                >
                  See Services
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating image cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex relative h-[400px] items-center justify-center"
          >
            <div className="absolute top-0 right-0 w-48 h-32 glass-card rounded-xl overflow-hidden rotate-6 hover:rotate-0 transition-smooth">
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
                }}
              />
            </div>
            <div className="absolute top-20 left-0 w-44 h-28 glass-card rounded-xl overflow-hidden -rotate-3 hover:rotate-0 transition-smooth">
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
                }}
              />
            </div>
            <div className="absolute bottom-10 right-10 w-52 h-36 glass-card rounded-xl overflow-hidden rotate-2 hover:rotate-0 transition-smooth">
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(135deg, #141e30 0%, #243b55 50%, #1c2833 100%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/+919876543210?text=Book%20via%20WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-smooth"
        data-ocid="whatsapp.floating.button"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="text-sm font-medium hidden sm:inline">
          Book via WhatsApp
        </span>
      </a>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
      `}</style>
    </section>
  );
}

/* ─── Features Strip ─── */
const FEATURES = [
  {
    icon: Droplets,
    title: "Interactive Foam Fun",
    description:
      "Customers actively participate in the foam spraying experience while our experts handle the professional detailing.",
  },
  {
    icon: Sparkles,
    title: "Expert Detailing",
    description:
      "Paint-safe professional service using premium products and techniques that protect your vehicle's finish.",
  },
  {
    icon: MapPin,
    title: "Doorstep Convenience",
    description:
      "We come to your location anywhere in Chandigarh, Mohali, or Panchkula. No need to drive to a car wash.",
  },
];

function FeaturesStrip() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 space-y-4 hover:bg-white/10 transition-smooth"
            >
              <div className="w-12 h-12 rounded-lg bg-[#00D9FF]/10 flex items-center justify-center">
                <f.icon className="h-6 w-6 text-[#00D9FF]" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Before/After Slider ─── */
const BEFORE_AFTER_PAIRS = [
  {
    label: "Foam Fun Basic",
    beforeImg:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&q=80",
  },
  {
    label: "Foam Fun Premium",
    beforeImg:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80",
  },
  {
    label: "Foam Fun Pro",
    beforeImg:
      "https://images.unsplash.com/photo-1600708888043-f98a5a28db6c?w=800&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
  },
  {
    label: "Monthly Membership",
    beforeImg:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80",
  },
];

function BeforeAfterSlider({
  beforeImg,
  afterImg,
  label,
}: {
  beforeImg: string;
  afterImg: string;
  label: string;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    handleMove(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const onPointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        className="relative h-48 rounded-xl overflow-hidden cursor-ew-resize select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* After (revealed) */}
        <img
          src={afterImg}
          alt={`${label} after wash`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Before (clipped) */}
        <img
          src={beforeImg}
          alt={`${label} before wash`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        />
        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#00D9FF] shadow-neon-glow"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#00D9FF] flex items-center justify-center shadow-neon-glow">
            <ChevronRight className="h-4 w-4 text-black" />
          </div>
        </div>
        {/* Labels */}
        <span className="absolute top-3 left-3 text-xs font-bold bg-black/60 text-white px-2 py-1 rounded">
          Before
        </span>
        <span className="absolute top-3 right-3 text-xs font-bold bg-[#00D9FF]/80 text-black px-2 py-1 rounded">
          After
        </span>
      </div>
      <p className="text-sm font-medium text-center text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

function BeforeAfterGallery() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>See The Transformation</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BEFORE_AFTER_PAIRS.map((pair, i) => (
            <motion.div
              key={pair.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <BeforeAfterSlider {...pair} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
const TESTIMONIALS = [
  {
    name: "Rahul S.",
    location: "Chandigarh",
    rating: 5,
    quote:
      "The foam experience was incredible! My car looks brand new and the team was super professional. Highly recommend!",
  },
  {
    name: "Priya M.",
    location: "Mohali",
    rating: 5,
    quote:
      "Best car wash service I've ever used. They came right to my doorstep and the results were amazing. Worth every rupee.",
  },
  {
    name: "Arjun K.",
    location: "Panchkula",
    rating: 5,
    quote:
      "The interactive foam spray was so much fun! My kids loved watching. Plus the detailing quality is top-notch.",
  },
  {
    name: "Neha R.",
    location: "Chandigarh",
    rating: 5,
    quote:
      "Premium service at an affordable price. The monthly membership is a steal. My car has never looked better!",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          // biome-ignore lint/suspicious/noArrayIndexKey: static fixed-length array
          key={`star-${i}`}
          className={`h-4 w-4 ${
            i < count
              ? "text-yellow-400 fill-yellow-400"
              : "text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>What Our Customers Say</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 space-y-4 hover:bg-white/10 transition-smooth"
            >
              <StarRating count={t.rating} />
              <p className="text-sm text-foreground leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-2 border-t border-white/10">
                <p className="text-sm font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Membership Plans Preview ─── */
const PLANS = [
  {
    name: "Basic",
    price: SERVICE_PRICES.FoamFunBasic,
    unit: "/wash",
    features: [
      "Exterior foam wash",
      "Hand dry finish",
      "Tire cleaning",
      "Window wipe",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: SERVICE_PRICES.FoamFunPremium,
    unit: "/wash",
    features: [
      "Complete exterior & interior",
      "Tire dressing",
      "Glass polish",
      "Dashboard cleaning",
    ],
    popular: true,
  },
  {
    name: "Pro",
    price: SERVICE_PRICES.FoamFunPro,
    unit: "/wash",
    features: [
      "Full detailing package",
      "Clay bar treatment",
      "Wax sealant",
      "Interior sanitization",
    ],
    popular: false,
  },
];

function MembershipPlans() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>Choose Your Plan</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`glass-card rounded-xl p-6 space-y-6 transition-smooth hover:bg-white/10 ${
                plan.popular ? "neon-border scale-[1.02] md:scale-105" : ""
              }`}
            >
              {plan.popular && (
                <Badge className="bg-[#00D9FF] text-black font-bold">
                  Most Popular
                </Badge>
              )}
              <div>
                <h3 className="font-display text-xl font-bold neon-text">
                  {plan.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">
                    ₹{plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plan.unit}
                  </span>
                </div>
              </div>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-[#00D9FF] shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/booking"
                data-ocid={`plan.${plan.name.toLowerCase()}.button`}
              >
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-[#00D9FF] text-black font-bold hover:bg-[#00D9FF]/90 shadow-neon-glow"
                      : "glass-card text-white hover:bg-white/10 border-white/20"
                  }`}
                >
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Monthly membership card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 glass-card neon-border rounded-xl p-8 text-center space-y-4 max-w-2xl mx-auto"
        >
          <Badge className="bg-[#00D9FF]/20 text-[#00D9FF] border-[#00D9FF]/30">
            Founding Member Offer
          </Badge>
          <h3 className="font-display text-2xl font-bold text-white">
            Monthly Membership
          </h3>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold neon-text">
              ₹{SERVICE_PRICES.MonthlyMembership}
            </span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Unlimited washes every month with priority booking, exclusive perks,
            and reward points on every visit.
          </p>
          <Link to="/booking" data-ocid="plan.monthly.button">
            <Button className="bg-[#00D9FF] text-black font-bold hover:bg-[#00D9FF]/90 shadow-neon-glow">
              Join Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Service Locations ─── */
const LOCATIONS = [
  {
    city: "Chandigarh",
    areas: "Sector 17, Sector 22, Sector 35, Panchkula Road, Zirakpur Road",
    status: "Available Now" as const,
  },
  {
    city: "Mohali",
    areas: "Phase 1, Phase 3, Phase 5, Phase 7, Airport Road",
    status: "Available Now" as const,
  },
  {
    city: "Panchkula",
    areas: "Sector 5, Sector 7, Sector 9, Sector 20, Pinjore Road",
    status: "Coming Soon" as const,
  },
];

function ServiceLocations() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>We Come To You</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOCATIONS.map((loc, i) => (
            <motion.div
              key={loc.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 space-y-4 hover:bg-white/10 transition-smooth"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">
                  {loc.city}
                </h3>
                <Badge
                  variant={
                    loc.status === "Available Now" ? "default" : "secondary"
                  }
                  className={
                    loc.status === "Available Now"
                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                      : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                  }
                >
                  {loc.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{loc.areas}</p>
              <div className="flex items-center gap-2 text-sm text-[#00D9FF]">
                <MapPin className="h-4 w-4" />
                <span>Doorstep service</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ Accordion ─── */
const FAQS = [
  {
    question: "What is the Foam Society experience?",
    answer:
      "Foam Society combines interactive foam spraying fun with professional car detailing. You get to participate in the foam application while our trained experts handle the paint-safe detailing process, delivering a showroom finish every time.",
  },
  {
    question: "Is foam washing safe for my car's paint?",
    answer:
      "Absolutely. We use pH-balanced, premium foam solutions specifically designed to be gentle on all paint types. Our experts are trained in paint-safe techniques and use microfiber materials to prevent any scratches or swirl marks.",
  },
  {
    question: "How long does a wash take?",
    answer:
      "A standard Foam Fun Basic wash takes about 30-45 minutes. Premium and Pro packages can take 60-90 minutes depending on the vehicle size and condition. We always ensure thorough quality without rushing.",
  },
  {
    question: "Do you service all vehicle types?",
    answer:
      "Yes! We service sedans, SUVs, hatchbacks, and trucks. Each vehicle type has a tailored service approach to ensure the best results. Select your vehicle type during booking for accurate pricing.",
  },
  {
    question: "How do I book a wash?",
    answer:
      "Simply click the 'Book Now' button, select your vehicle type, choose a package, pick a date and time slot, and enter your address. You can also book via WhatsApp for added convenience.",
  },
  {
    question: "What areas do you currently serve?",
    answer:
      "We currently offer doorstep service across Chandigarh and Mohali. Panchkula service is coming soon. We plan to expand to more cities as we grow.",
  },
];

function FAQSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                // biome-ignore lint/suspicious/noArrayIndexKey: static fixed-length array
                key={`faq-${i}`}
                value={`faq-${i}`}
                className="glass-card rounded-lg border-0 px-4"
                data-ocid={`faq.item.${i + 1}`}
              >
                <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <FeaturesStrip />
      <BeforeAfterGallery />
      <Testimonials />
      <MembershipPlans />
      <ServiceLocations />
      <FAQSection />
    </Layout>
  );
}
