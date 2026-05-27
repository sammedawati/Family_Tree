import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence, type Transition } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import {
  TreePine, Users, Image as ImageIcon, Shield, Heart, Sparkles,
  ArrowRight, Sun, Moon, Menu, X, Star, Quote, Crown,
  ChevronDown, Clock, Globe2, BookOpen, Mic, Award,
  Lock, Camera, FileText, Music, Landmark, GraduationCap,
  Building2, Gem, Eye, Layers, Cloud, Video, History,
  CheckCircle2, Phone, Mail, MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme-context";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({ component: Landing });

/* ═══════════════════════════════════════════════════════
   ANIMATION PRESETS
   ═══════════════════════════════════════════════════════ */
const springTransition = { type: "spring", stiffness: 100, damping: 20 };
const EASE_CUSTOM: [number, number, number, number] = [0.22, 1, 0.36, 1];
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: EASE_CUSTOM } satisfies Transition,
};

function Landing() {
  return (
    <div className="min-h-screen selection:bg-primary/20">
      <Navbar />
      <Hero />
      <StatsSection />
      <InteractiveTreePreview />
      <MemoryGallery />
      <ValuesSection />
      <Testimonials />
      <PricingSection />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════ */
function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tree", label: "Interactive Tree" },
    { href: "#memories", label: "Gallery" },
    { href: "#pricing", label: "Investment" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4" : "py-6"}`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className={`flex items-center justify-between rounded-full px-6 py-2.5 transition-all ${scrolled ? "glass-apple shadow-xl" : "bg-transparent"}`}>
          <a href="#" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-warm-gradient text-white shadow-lg transition group-hover:scale-110">
              <TreePine className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">LegacyRoots</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] font-medium text-muted-foreground transition hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggle}
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <Button size="sm" className="hidden lg:flex rounded-full bg-warm-gradient text-white hover:opacity-90 shadow-lg px-6">
              Get Early Access
            </Button>
            <button onClick={() => setOpen(!open)} className="lg:hidden h-9 w-9 flex items-center justify-center">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 inset-x-6 lg:hidden glass-apple rounded-3xl p-6 flex flex-col gap-4 shadow-2xl"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-lg font-medium py-2">{l.label}</a>
            ))}
            <Button className="w-full rounded-full bg-warm-gradient text-white mt-2">Get Started</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative pt-28 pb-12 md:pt-36 md:pb-20 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[50%] h-[60%] rounded-full bg-orange-400/10 blur-[120px]" />
        <div className="absolute top-[5%] right-[5%] w-[40%] h-[50%] rounded-full bg-amber-400/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
        >
          Preserve Your Family <br />
          <span className="text-warm-gradient">Legacy Forever.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          Build a living family tree, archive precious memories, and pass down your story to future generations in a beautiful, secure digital vault.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Button size="lg" className="rounded-full bg-warm-gradient text-white px-10 h-14 text-lg shadow-2xl hover:scale-105 transition-transform">
            Start Your Tree <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg glass-apple hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all">
            Watch the Film
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 relative px-4"
        >
          <div className="glass-apple rounded-[2.5rem] p-4 relative bg-white/10">
            <img
              src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=2000"
              alt="App Preview"
              className="rounded-[2rem] w-full shadow-2xl border border-white/20"
            />
            <div className="absolute -bottom-6 -right-6 md:-right-12 glass-apple p-4 rounded-3xl shadow-2xl max-w-[200px] text-left hidden sm:block">
              <div className="flex -space-x-2 mb-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-neutral-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-medium text-muted-foreground">Joined by 12,000+ families this month.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   STATS SECTION
   ═══════════════════════════════════════════════════════ */
function StatsSection() {
  const stats = [
    { label: "Memories Saved", value: "2M+" },
    { label: "Families Unified", value: "45k" },
    { label: "Generations Tracked", value: "12" },
    { label: "Uptime Guaranteed", value: "99.9%" },
  ];

  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div {...fadeUp} transition={{ delay: i * 0.1 }} key={s.label} className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold text-warm-gradient">{s.value}</h3>
              <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-widest">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   INTERACTIVE TREE PREVIEW
   ═══════════════════════════════════════════════════════ */
function InteractiveTreePreview() {
  return (
    <section id="tree" className="py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div {...fadeUp} className="flex-1 text-left">
            <span className="text-sm font-bold text-primary tracking-widest uppercase">The Experience</span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
              A Tree That <br /><span className="text-warm-gradient">Breathes With You.</span>
            </h2>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              Our interactive family tree doesn't just show names. It houses stories. Tap a member to hear their voice, see their photos, and explore the legacy they left behind.
            </p>
            <div className="mt-10 space-y-6">
              {[
                "Smooth fluid animations for infinite growing",
                "Media-rich nodes with photos and videos",
                "Automated connection mapping",
                "Multi-branch view for large estates"
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="font-medium text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex-1 relative w-full aspect-square max-w-xl">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-[100px]" />
            <motion.div
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              className="relative glass-apple rounded-[3rem] p-8 h-full flex items-center justify-center border border-white/30"
            >
              <svg viewBox="0 0 400 400" className="w-full h-full text-primary">
                <defs>
                  {[
                    { x: 200, y: 350, imgId: "21" }, { x: 200, y: 250, imgId: "22" },
                    { x: 100, y: 150, imgId: "23" }, { x: 300, y: 150, imgId: "24" },
                    { x: 50, y: 80, imgId: "25" }, { x: 150, y: 80, imgId: "26" },
                    { x: 250, y: 80, imgId: "27" }, { x: 350, y: 80, imgId: "28" },
                  ].map((p, i) => (
                    <clipPath key={i} id={`clip-${i}`}>
                      <circle cx={p.x} cy={p.y} r="20" />
                    </clipPath>
                  ))}
                </defs>

                {/* Tree branches */}
                <motion.path
                  d="M200,350 L200,250 M200,250 L100,150 M200,250 L300,150 M100,150 L50,80 M100,150 L150,80 M300,150 L250,80 M300,150 L350,80"
                  fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 2 }}
                />

                {/* Circle outlines + photos */}
                {[
                  { x: 200, y: 350, imgId: "21" }, { x: 200, y: 250, imgId: "22" },
                  { x: 100, y: 150, imgId: "23" }, { x: 300, y: 150, imgId: "24" },
                  { x: 50, y: 80, imgId: "25" }, { x: 150, y: 80, imgId: "26" },
                  { x: 250, y: 80, imgId: "27" }, { x: 350, y: 80, imgId: "28" },
                ].map((p, i) => (
                  <motion.g key={i} initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5 + i * 0.12, type: "spring" }}>
                    {/* White background fill */}
                    <circle cx={p.x} cy={p.y} r="21" fill="white" />
                    {/* Profile photo clipped to circle */}
                    <image
                      href={`https://i.pravatar.cc/80?img=${p.imgId}`}
                      x={p.x - 20} y={p.y - 20}
                      width="40" height="40"
                      clipPath={`url(#clip-${i})`}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    {/* Stroke ring */}
                    <circle cx={p.x} cy={p.y} r="21" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </motion.g>
                ))}
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="h-16 w-16 rounded-full bg-warm-gradient animate-pulse flex items-center justify-center text-white shadow-2xl">
                  <Heart className="h-8 w-8" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   MEMORY GALLERY
   ═══════════════════════════════════════════════════════ */
function MemoryGallery() {
  const photos = [
    { src: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=800", tall: true, label: "Summer of '74", sub: "Grandma's 50th Birthday" },
    { src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800", tall: false, label: "Family Reunion", sub: "August 2010" },
    { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800", tall: false, label: "Holiday Trip", sub: "December 1998" },
    { src: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=800", tall: false, label: "Backyard Memories", sub: "Summer 2003" },
    { src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800", tall: false, label: "Golden Years", sub: "Autumn 2020" },
  ];

  return (
    <section id="memories" className="py-12 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-4xl md:text-6xl font-bold">A Gallery Of <span className="text-warm-gradient">Memories</span></h2>
          <p className="mt-6 text-muted-foreground text-lg">Every photo has a story. Our smart gallery organizes your family's history chronologically and by relation.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[240px]">
          {photos.map((photo, i) => (
            <motion.div
              {...fadeUp} transition={{ delay: i * 0.1 }}
              key={i}
              className={`relative group overflow-hidden rounded-[2rem] bg-neutral-200 dark:bg-neutral-800 ${photo.tall ? "sm:row-span-2" : "row-span-1"}`}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-7">
                <p className="text-white font-display text-xl font-semibold">{photo.label}</p>
                <p className="text-white/70 text-sm mt-1">{photo.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   VALUES / FEATURES
   ═══════════════════════════════════════════════════════ */
function ValuesSection() {
  const values = [
    { icon: Shield, title: "Vault Security", desc: "Military-grade encryption ensures your family data remains private and secure forever." },
    { icon: Globe2, label: "Global Presence", title: "Universal Access", desc: "Connect with family across the globe. Seamlessly share and edit from any device." },
    { icon: History, title: "Time Machine", desc: "Navigate through decades with our chronological timeline. Watch your family grow." },
    { icon: Mic, title: "Oral History", desc: "Record audio stories directly in the app. Preserve the voices that matter most." },
    { icon: Gem, title: "Premium Curation", desc: "Our concierge team helps you digitize old photos and organize complex family records." },
    { icon: Cloud, title: "Infinite Storage", desc: "Never worry about space again. Unlimited photos and videos for your entire lineage." },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <motion.div {...fadeUp} className="max-w-3xl mx-auto mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold">Built For <span className="text-warm-gradient">Generations.</span></h2>
          <p className="mt-8 text-lg text-muted-foreground">Every detail is designed to make preserving your history as easy and moving as taking a photo.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {values.map((v, i) => (
            <motion.div
              {...fadeUp} transition={{ delay: i * 0.1 }}
              key={v.title} className="text-left group"
            >
              <div className="h-12 w-12 rounded-2xl bg-orange-50 dark:bg-orange-950/20 flex items-center justify-center text-primary mb-6 transition group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════════════ */
function Testimonials() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent dark:from-neutral-950/20 pointer-events-none opacity-10" />
      <div className="mx-auto max-w-7xl px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <Quote className="h-16 w-16 opacity-20 mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              "This app helped me reconnect with my roots in a way I didn't think was possible."
            </h2>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=33" alt="User" />
              </div>
              <div>
                <p className="font-bold text-lg">Elizabeth Montgomery</p>
                <p className="text-white/70">Family Historian</p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="absolute -inset-10 bg-white/10 blur-[80px] rounded-full" />
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative glass-apple p-10 rounded-[3rem] border-white/20 bg-white/10"
            >
              <div className="space-y-8">
                <div className="flex gap-1 text-amber-300">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-xl leading-relaxed italic">
                  "Seeing my grandfather's voice recordings next to his war medals on the timeline brought the whole family to tears. LegacyRoots is truly a gift to the future."
                </p>
                <p className="font-bold">— David Chen, UK</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PRICING
   ═══════════════════════════════════════════════════════ */
function PricingSection() {
  const tiers = [
    {
      name: "Legacy", price: "Free", desc: "Perfect for starting your family archive.",
      features: ["Up to 100 members", "1GB Secure Cloud", "Standard Family Tree", "Shared Access"]
    },
    {
      name: "Heritage", price: "$12", isPopular: true, desc: "For families who want to store everything.",
      features: ["Unlimited members", "100GB Secure Storage", "Interactive Media Nodes", "Oral History Recording", "AI Memoir Builder"]
    },
    {
      name: "Dynasty", price: "$49", desc: "A white-glove service for large estates.",
      features: ["Priority Concierge Support", "1TB Archive Space", "Pro Digitization Service", "Private Heritage Book", "Full Data Export"]
    }
  ];

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold">Invest In Your <br /><span className="text-warm-gradient">Heritage.</span></h2>
          <p className="mt-8 text-lg text-muted-foreground">Keep your family history alive for less than a cup of coffee per month.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((t, i) => (
            <motion.div
              {...fadeUp} transition={{ delay: i * 0.1 }}
              key={t.name}
              className={`relative glass-apple rounded-[3rem] p-10 flex flex-col items-center text-center transition-all hover:scale-[1.03] ${t.isPopular ? "border-primary/30 ring-1 ring-primary/20 shadow-primary/5 shadow-2xl" : "border-white/20"}`}
            >
              {t.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-warm-gradient text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{t.name}</h3>
              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-5xl font-bold text-warm-gradient">{t.price}</span>
                {t.price !== "Free" && <span className="text-muted-foreground">/mo</span>}
              </div>
              <p className="mt-6 text-muted-foreground text-sm mb-8">{t.desc}</p>
              <ul className="w-full space-y-4 mb-10 text-left">
                {t.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
              <Button variant={t.isPopular ? "default" : "outline"} className={`w-full rounded-full h-12 text-base ${t.isPopular ? "bg-warm-gradient text-white hover:opacity-90" : "glass-apple"}`}>
                Select {t.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════ */
function FAQ() {
  const faqs = [
    { q: "Is my data ownership protected?", a: "Yes. You own 100% of your data. You can export your entire repository at any time in industry-standard formats." },
    { q: "Can multi-generational families collaborate?", a: "Absolutely. You can invite family members with different permissions—from 'View Only' for kids to 'Full Editor' for family historians." },
    { q: "What happens if LegacyRoots goes away?", a: "We have a heritage-trust fund ensuring your data remains archived for at least 100 years, regardless of our business status." },
    { q: "Is there a mobile app?", a: "Yes, our iOS and Android apps are designed for quick photo uploads and interactive tree exploration on the go." },
  ];

  return (
    <section id="faq" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div {...fadeUp} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Common <span className="text-warm-gradient">Questions</span></h2>
        </motion.div>
        <motion.div {...fadeUp} className="glass-apple rounded-[2.5rem] p-4 bg-white/20">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-neutral-200 dark:border-neutral-800 last:border-0 px-6">
                <AccordionTrigger className="font-display text-xl text-left py-6">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-lg pb-6 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section className="py-24 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-warm-gradient opacity-10" />
      <div className="mx-auto max-w-5xl px-6 relative text-center">
        <motion.div {...fadeUp}>
          <h2 className="text-4xl md:text-7xl font-bold mb-10 leading-tight">
            Your Story Deserves <br /><span className="text-warm-gradient">To Live Forever.</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Don't let a single memory fade. Start building your family legacy vault today and gift it to the generations of tomorrow.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="rounded-full bg-warm-gradient text-white px-12 h-16 text-xl shadow-2xl hover:scale-105 transition-all">
              Create My Vault Free
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-xl glass-apple hover:bg-white dark:hover:bg-neutral-800 transition-all">
              Book a Consultation
            </Button>
          </div>
          <p className="mt-10 text-muted-foreground text-sm font-medium">No credit card required for the Legacy starter plan.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="py-20 border-t border-border bg-neutral-50 dark:bg-neutral-900/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-warm-gradient text-white shadow-lg">
                <TreePine className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">LegacyRoots</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">
              Preserving human history, one family at a time. Built with love for future generations.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Features</a></li>
              <li><a href="#" className="hover:text-primary">Integrations</a></li>
              <li><a href="#" className="hover:text-primary">Pricing</a></li>
              <li><a href="#" className="hover:text-primary">Family Tree</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">About Us</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Documentation</a></li>
              <li><a href="#" className="hover:text-primary">Help Center</a></li>
              <li><a href="#" className="hover:text-primary">Community</a></li>
              <li><a href="#" className="hover:text-primary">Legal</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Subscribe</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white dark:bg-neutral-800 border border-border rounded-full px-4 py-2 w-full text-xs" />
              <Button size="icon" className="rounded-full bg-warm-gradient text-white flex-shrink-0">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[12px] text-muted-foreground">© 2026 LegacyRoots Inc. All rights reserved.</p>
          <div className="flex gap-8 text-[12px] text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
