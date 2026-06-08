import React from "react";
import ReactDOM from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import "./styles.css";

const dentalServices = [
  "Smile Makeover",
  "Teeth Whitening",
  "Veneers",
  "Dental Implants",
  "Orthodontics",
  "Root Canal Treatment"
];

const cosmetologyServices = [
  "Hydrafacial",
  "Chemical Peels",
  "Acne Treatment",
  "Pigmentation Correction",
  "Anti-Aging Therapy",
  "Botox & Fillers",
  "Skin Rejuvenation"
];

const hairServices = ["PRP Therapy", "Hair Restoration", "Hair Fall Solutions"];

const whyChoose = [
  "Experienced Specialists",
  "Advanced Technology",
  "Personalized Care",
  "Safe Procedures",
  "Luxury Patient Experience",
  "Transparent Consultation"
];

const doctors = [
  {
    name: "Dr. Aanya Kapoor",
    qualification: "BDS, MDS Cosmetic Dentistry",
    experience: "12+ Years Experience",
    specialization: "Smile Design, Veneers, Full Mouth Rehabilitation"
  },
  {
    name: "Dr. Mira Fernandez",
    qualification: "MBBS, MD Dermatology & Aesthetics",
    experience: "10+ Years Experience",
    specialization: "Skin Rejuvenation, Fillers, Anti-Aging Therapies"
  },
  {
    name: "Dr. Zayn Ahmed",
    qualification: "MDS, Trichology & Hair Restoration",
    experience: "9+ Years Experience",
    specialization: "PRP Therapy, Hair Regrowth, Advanced Scalp Care"
  }
];

const testimonials = [
  {
    name: "Priya S.",
    role: "Smile Makeover Patient",
    quote:
      "The experience felt like a five-star wellness clinic. The team was reassuring, precise, and the results transformed my confidence.",
    rating: 5
  },
  {
    name: "Anika R.",
    role: "Skin Rejuvenation Patient",
    quote:
      "Elegant environment, clear explanation, and a treatment plan tailored to my skin goals. Everything felt premium and professional.",
    rating: 5
  },
  {
    name: "Rahul M.",
    role: "Hair Restoration Patient",
    quote:
      "From consultation to follow-up, the care was exceptional. I appreciated the honesty, transparency, and advanced treatment approach.",
    rating: 5
  }
];

const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Use the booking form, call our clinic, or message us on our social channels. Our front desk will help you confirm a convenient consultation slot."
  },
  {
    q: "Are treatments safe?",
    a: "Yes. We follow clinical protocols, use approved technologies, and create personalized treatment plans after a proper assessment."
  },
  {
    q: "What is the consultation process?",
    a: "Your consultation includes an expert evaluation, goals discussion, treatment options, expected outcomes, and a clear plan before anything begins."
  },
  {
    q: "How long do results last?",
    a: "Longevity depends on the treatment, lifestyle, and maintenance plan. We will explain realistic timelines and aftercare for every service."
  },
  {
    q: "Do you offer personalized treatment plans?",
    a: "Absolutely. Every plan is tailored to your facial structure, skin condition, oral health, goals, and comfort level."
  }
];

const services = [
  { title: "Dental Services", items: dentalServices, accent: "from-champagne-100 to-white" },
  { title: "Cosmetology Services", items: cosmetologyServices, accent: "from-slate-100 to-white" },
  { title: "Hair Treatments", items: hairServices, accent: "from-amber-50 to-white" }
];

const transformationCards = [
  {
    label: "Smile Makeovers",
    badge: "Before / After",
    type: "image",
    image: "/images/smile-makeover-before-after.jpg",
    caption: "Smile Makeover",
    alt: "Smile makeover before and after"
  },
  {
    label: "Teeth Whitening",
    badge: "Before / After",
    type: "image",
    image: "/images/teeth-whitening-before-after.jpg",
    caption: "Teeth Whitening",
    alt: "Teeth whitening before and after"
  },
  {
    label: "Skin Treatments",
    badge: "Before / After",
    type: "image",
    image: "/images/skin-treatments-before-after.jpg",
    caption: "Skin Treatments",
    alt: "Skin treatments before and after"
  },
  {
    label: "Facial Aesthetics",
    badge: "Before / After",
    type: "image",
    image: "/images/facial-aesthetics-before-after.jpg",
    caption: "Facial Aesthetics",
    alt: "Facial aesthetics before and after"
  },
  {
    label: "Hair Restoration",
    badge: "Treatment",
    type: "image",
    image: "/images/hair-restoration-before-after.jpg",
    caption: "Hair Restoration",
    alt: "Hair restoration treatment"
  }
];

function App() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(214,181,102,0.16),_transparent_35%),linear-gradient(180deg,#f8f5ef_0%,#fcfbf8_45%,#f3eee6_100%)] font-sans text-slate-900">
      <AmbientDecor />
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <Header />
      <main>
        <Hero />
        <ClinicImageStrip />
        <About />
        <ServicesSection />
        <WhyChooseUs />
        <DoctorsSection />
        <Transformations />
        <TestimonialsSection />
        <FaqSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-champagne-200 shadow-luxury">
            <span className="font-display text-2xl">A</span>
          </div>
          <div>
            <div className="font-display text-2xl leading-none tracking-wide text-slate-950">
              Adonai Aesthetics
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.38em] text-slate-500">
              Best Dental & Cosmetology Care
            </div>
          </div>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          {["About", "Services", "Doctors", "FAQ", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-slate-950">
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#booking"
          className="rounded-full border border-champagne-300 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-luxury transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Book Consultation
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-slate-600 shadow-sm backdrop-blur">
            Premium dental and facial aesthetics
          </div>
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Achieve Your Perfect Smile & Radiant Beauty
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Expert dental care and advanced cosmetology treatments designed to enhance your confidence with personalized solutions and modern technology.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-luxury transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Book Consultation
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-950/15 bg-white/70 px-8 py-4 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-champagne-300 hover:bg-champagne-50"
            >
              Explore Treatments
            </a>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <Stat value="12+" label="Years of excellence" />
            <Stat value="4.9/5" label="Patient satisfaction" />
            <Stat value="24/7" label="Support and guidance" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="relative"
        >
          <div className="absolute -left-6 top-10 hidden rounded-3xl border border-white/70 bg-white/70 p-4 shadow-luxury backdrop-blur-xl lg:block">
            <MiniBadge title="Premium Video" desc="Clinic ambience and treatment highlight" />
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-4 shadow-luxury backdrop-blur-xl">
            <video
              className="h-[520px] w-full rounded-[1.6rem] object-cover"
              src="/videos/hero-right.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ClinicImageStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/75 p-3 shadow-luxury backdrop-blur">
          <img
            src="/images/hero-hair.jpg"
            alt="Hair treatment consultation"
            className="h-72 w-full rounded-[1.4rem] object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/75 p-3 shadow-luxury backdrop-blur">
          <img
            src="/images/hero-skin.jpg"
            alt="Skin treatment procedure"
            className="h-72 w-full rounded-[1.4rem] object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/75 p-3 shadow-luxury backdrop-blur">
          <img
            src="/images/hero-dental.jpg"
            alt="Dental treatment procedure"
            className="h-72 w-full rounded-[1.4rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About Adonai Aesthetics"
        title="A premium destination for dental care, facial aesthetics, skin rejuvenation and cosmetic treatments."
        desc="We combine modern medical expertise with a luxury hospitality mindset to create results that feel both clinically responsible and beautifully refined."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <InfoCard
          title="Mission"
          body="To deliver exceptional dental, skin, and hair care through precise treatment planning, compassionate service, and modern medical technology."
        />
        <InfoCard
          title="Vision"
          body="To be a globally trusted premium aesthetics clinic known for natural-looking outcomes, transparent care, and an unforgettable patient experience."
        />
        <InfoCard
          title="Core Values"
          body="Integrity, personalization, clinical excellence, safety, elegance, and respect for every patient's goals and individuality."
        />
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Services"
        title="High-end treatments crafted for beauty, oral health, and long-term confidence."
        desc="Every service is presented with a clear purpose, premium visual hierarchy, and elegant hover behavior."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {services.map((group) => (
          <motion.div
            key={group.title}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className={`rounded-[2rem] border border-white/70 bg-gradient-to-br ${group.accent} p-7 shadow-luxury backdrop-blur`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl text-slate-950">{group.title}</h3>
              <span className="rounded-full border border-slate-900/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Premium
              </span>
            </div>
            <div className="mt-6 grid gap-3">
              {group.items.map((item) => (
                <ServicePill key={item} label={item} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="A luxury healthcare experience built around trust, comfort, and outcomes."
        desc="Our care model is designed to feel premium from the first consultation to the final follow-up."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {whyChoose.map((item, index) => (
          <FeatureCard key={item} index={index} title={item} />
        ))}
      </div>
    </section>
  );
}

function DoctorsSection() {
  return (
    <section id="doctors" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Doctor & Specialists"
        title="Experienced professionals with a refined approach to dental and aesthetic care."
        desc="Every profile combines authority, warmth, and the reassurance patients expect from an international luxury clinic."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <motion.article
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            key={doctor.name}
            className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-luxury backdrop-blur"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,rgba(236,220,181,0.9),rgba(15,17,21,0.92))] p-6 text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_50%)]" />
              <div className="flex items-end gap-5">
                <div className="flex h-28 w-24 items-end justify-center rounded-[1.2rem] bg-white/15 backdrop-blur">
                  <div className="mb-3 h-16 w-16 rounded-full bg-[linear-gradient(180deg,#fff,#d8c39a)]" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-champagne-100">
                    Doctor photo placeholder
                  </div>
                  <h3 className="mt-2 font-display text-3xl">{doctor.name}</h3>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <DetailRow label="Qualification" value={doctor.qualification} />
              <DetailRow label="Experience" value={doctor.experience} />
              <DetailRow label="Specialization" value={doctor.specialization} />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Transformations() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Before & After"
        title="Premium transformations with elegant comparison slider effects."
        desc="Each panel is designed to suggest clinical improvement while keeping the presentation tasteful and luxurious."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {transformationCards.map((card) => (
          <TransformationCard key={card.label} card={card} />
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % testimonials.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Patient Testimonials"
        title="Real stories from patients who wanted beauty, confidence, and clinical care in one place."
        desc="The carousel rotates gently so the section feels alive without distracting from the message."
      />
      <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-luxury backdrop-blur">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_0.45fr]">
          <div className="rounded-[1.75rem] bg-[linear-gradient(180deg,#14161c,#2a231d)] p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-champagne-200">
                  Featured review
                </div>
                <div className="mt-2 font-display text-4xl">Luxury care, proven trust.</div>
              </div>
              <div className="hidden h-20 w-20 rounded-full border border-white/20 bg-[radial-gradient(circle_at_35%_30%,#fff,rgba(255,255,255,0.1))] sm:block" />
            </div>
            <div className="mt-10">
              <div className="flex gap-1 text-champagne-200">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} />
                ))}
              </div>
              <p className="mt-5 text-lg leading-8 text-white/85">{testimonials[active].quote}</p>
              <div className="mt-8">
                <div className="font-semibold text-white">{testimonials[active].name}</div>
                <div className="text-sm text-white/60">{testimonials[active].role}</div>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                className={`rounded-[1.6rem] border p-5 text-left transition ${
                  active === index
                    ? "border-champagne-300 bg-champagne-50 shadow-lg"
                    : "border-slate-200 bg-white/80 hover:border-champagne-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#e5d0a0,#9f8450)] text-lg font-semibold text-white">
                    {item.name.slice(0, 1)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-950">{item.name}</div>
                    <div className="text-sm text-slate-500">{item.role}</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, star) => (
                    <StarIcon key={star} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = React.useState(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Clear answers with a polished accordion layout."
        desc="Transparency matters. We keep the explanations short, calm, and confidence-building."
      />
      <div className="mt-12 space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          return (
            <button
              key={faq.q}
              onClick={() => setOpen(isOpen ? -1 : index)}
              className="w-full rounded-[1.5rem] border border-white/70 bg-white/80 p-6 text-left shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-luxury"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-slate-950">{faq.q}</h3>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white">
                  {isOpen ? "-" : "+"}
                </span>
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden text-slate-600"
                  >
                    <p className="pt-4 leading-7">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section id="booking" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Appointment Booking"
        title="Reserve your consultation with a luxury booking experience."
        desc="The form is intentionally calm, minimal, and conversion-focused."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(15,17,21,0.98),rgba(43,35,28,0.92))] p-8 text-white shadow-luxury">
          <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-champagne-200">
            Luxury booking
          </div>
          <div className="mt-3 font-display text-4xl">Schedule your personalized consultation.</div>
          <p className="mt-5 max-w-lg leading-7 text-white/70">
            Share a few details and our team will guide you to the right specialist and treatment pathway.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <BookingStat label="Response time" value="Within 24 hours" />
            <BookingStat label="Consultation style" value="In-clinic or virtual" />
          </div>
        </div>
        <form
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-4 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-luxury backdrop-blur sm:p-8"
        >
          {["Full Name", "Phone Number", "Email Address"].map((placeholder) => (
            <input
              key={placeholder}
              placeholder={placeholder}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition placeholder:text-slate-400 focus:border-champagne-300 focus:ring-4 focus:ring-champagne-100"
            />
          ))}
          <select className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-champagne-300 focus:ring-4 focus:ring-champagne-100">
            <option>Select Treatment</option>
            {["Smile Makeover", "Teeth Whitening", "Hydrafacial", "Botox & Fillers", "Hair Restoration", "Custom Consultation"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="date"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-champagne-300 focus:ring-4 focus:ring-champagne-100"
            />
            <input
              type="text"
              placeholder="Preferred Time"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition placeholder:text-slate-400 focus:border-champagne-300 focus:ring-4 focus:ring-champagne-100"
            />
          </div>
          <textarea
            rows={5}
            placeholder="Message"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition placeholder:text-slate-400 focus:border-champagne-300 focus:ring-4 focus:ring-champagne-100"
          />
          <button
            type="submit"
            className="rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white shadow-luxury transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Submit Booking Request
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Find us, call us, and connect with the clinic with ease."
        desc="The contact area balances utility with an elevated presentation that feels international and trustworthy."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-luxury backdrop-blur">
          <div className="relative min-h-[420px] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#17191f,#4b4030)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(235,205,133,0.16),transparent_30%)]" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="rounded-[1.75rem] border border-white/20 bg-white/10 p-8 text-center text-white backdrop-blur-xl">
                <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-champagne-200">
                  Google Maps placeholder
                </div>
                <div className="mt-3 font-display text-4xl">Clinic location map</div>
                <p className="mt-4 max-w-md text-white/75">
                  Replace this panel with your actual embedded map once the clinic address is finalized.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid gap-6">
          <ContactCard title="Clinic Address" value="123 Luxury Avenue, Boutique District, New Delhi, India" />
          <ContactCard title="Phone Number" value="+91 98765 43210" />
          <ContactCard title="Email Address" value="hello@adonaiaesthetics.com" />
          <ContactCard title="Business Hours" value="Mon - Sat: 10:00 AM - 7:00 PM | Sun: By Appointment" />
          <div className="rounded-[1.6rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Social Media</div>
            <div className="mt-4 flex flex-wrap gap-3">
              {["Instagram", "Facebook", "YouTube", "LinkedIn"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-champagne-300 hover:bg-champagne-50"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/50 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="font-display text-3xl text-slate-950">Adonai Aesthetics</div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
              Premium dental and cosmetology care designed to elevate confidence with refined clinical excellence.
            </p>
          </div>
          <FooterGroup title="Quick Links" items={["About", "Services", "Doctors", "FAQ", "Contact"]} />
          <FooterGroup title="Services" items={["Smile Makeover", "Hydrafacial", "Botox & Fillers", "Hair Restoration"]} />
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Contact</div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>+91 98765 43210</p>
              <p>hello@adonaiaesthetics.com</p>
              <p>123 Luxury Avenue, Boutique District</p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>(c) 2026 Adonai Aesthetics. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Instagram", "Facebook"].map((item) => (
              <a key={item} href="#" className="transition hover:text-slate-950">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-[linear-gradient(180deg,rgba(248,245,239,0.98),rgba(255,255,255,0.96))] backdrop-blur-xl"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        className="grid h-24 w-24 place-items-center rounded-full border border-champagne-200 bg-white shadow-luxury"
      >
        <div className="h-16 w-16 rounded-full border border-slate-950/10 bg-[conic-gradient(from_0deg,#d6b566,#f9f1dd,#a4863f,#d6b566)] p-1">
          <div className="grid h-full w-full place-items-center rounded-full bg-white">
            <span className="font-display text-4xl text-slate-950">A</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AmbientDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [0, -16, 0], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[-6rem] top-40 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(214,181,102,0.26),rgba(214,181,102,0))] blur-2xl"
      />
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-4rem] top-[18rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(17,19,23,0.12),rgba(17,19,23,0))] blur-3xl"
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.36)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.36)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="max-w-3xl">
      <div className="text-[11px] font-semibold uppercase tracking-[0.4em] text-champagne-500">{eyebrow}</div>
      <h2 className="mt-4 font-display text-4xl leading-tight text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-slate-600">{desc}</p>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-[1.6rem] border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
      <div className="font-display text-3xl text-slate-950">{value}</div>
      <div className="mt-1 text-sm text-slate-500">{label}</div>
    </div>
  );
}

function MiniBadge({ title, desc }) {
  return (
    <div className="min-w-[220px] rounded-[1.4rem] border border-white/70 bg-white/75 p-4 backdrop-blur">
      <div className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">{title}</div>
      <div className="mt-1 text-sm font-medium text-slate-900">{desc}</div>
    </div>
  );
}

function FloatingCard({ title, value, className = "" }) {
  return (
    <div className={`absolute ${className} rounded-[1.35rem] border border-white/70 bg-white/80 px-4 py-3 shadow-luxury backdrop-blur`}>
      <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">{title}</div>
      <div className="mt-1 font-semibold text-slate-950">{value}</div>
    </div>
  );
}

function InfoCard({ title, body }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="rounded-[2rem] border border-white/70 bg-white/80 p-7 shadow-sm backdrop-blur"
    >
      <div className="text-[11px] font-semibold uppercase tracking-[0.34em] text-champagne-500">{title}</div>
      <p className="mt-4 leading-7 text-slate-600">{body}</p>
    </motion.article>
  );
}

function ServicePill({ label }) {
  return (
    <div className="group flex items-center justify-between rounded-2xl border border-slate-900/8 bg-white/75 px-4 py-4 transition hover:border-champagne-300 hover:bg-white">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-950 text-xs font-semibold text-white">
          {label.slice(0, 1)}
        </div>
        <div className="font-medium text-slate-800">{label}</div>
      </div>
      <span className="text-slate-300 transition group-hover:text-champagne-400">{">"}</span>
    </div>
  );
}

function FeatureCard({ title, index }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
      className="rounded-[1.8rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur"
    >
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#d7b86c,#111318)] text-white shadow-lg">
          0{index + 1}
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500">Feature</div>
          <h3 className="mt-1 text-xl font-semibold text-slate-950">{title}</h3>
        </div>
      </div>
    </motion.div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
      <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">{label}</div>
      <div className="mt-2 text-sm leading-6 text-slate-700">{value}</div>
    </div>
  );
}

function TransformationCard({ card }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-4 shadow-luxury backdrop-blur">
      <div className="flex items-center justify-between px-2 py-2">
        <h3 className="font-display text-3xl text-slate-950">{card.label}</h3>
        <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          {card.badge}
        </div>
      </div>

      {card.type === "slider" ? (
        <SliderComparison before={card.before} after={card.after} alt={card.alt} />
      ) : card.type === "pair" ? (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <ImagePanel src={card.before} alt={`${card.label} before`} caption="Before" />
          <ImagePanel src={card.after} alt={`${card.label} after`} caption="After" />
        </div>
      ) : (
        <div className="relative mt-4 overflow-hidden rounded-[1.6rem] bg-slate-950">
          <img src={card.image} alt={card.alt} className="h-[310px] w-full object-cover" />
          <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700">
            {card.caption}
          </div>
        </div>
      )}
    </div>
  );
}

function SliderComparison({ before, after, alt }) {
  const [position, setPosition] = React.useState(52);

  return (
    <div className="relative mt-4 h-[310px] overflow-hidden rounded-[1.6rem] bg-slate-950">
      <img src={after} alt={`${alt} after`} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent),radial-gradient(circle_at_top,rgba(214,181,102,0.16),transparent_38%)]" />
      <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img src={before} alt={`${alt} before`} className="h-full w-full object-cover" />
        <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700">
          Before
        </div>
      </div>
      <div className="absolute inset-y-0 left-0 w-px bg-white/80" style={{ left: `${position}%` }} />
      <div className="absolute inset-y-0 flex items-center" style={{ left: `calc(${position}% - 18px)` }}>
        <div className="grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white shadow-lg">
          <span className="text-slate-800">|</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center">
        <input
          type="range"
          min="15"
          max="85"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="w-4/5 accent-[#d1aa57]"
        />
      </div>
      <div className="absolute right-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white">
        After
      </div>
    </div>
  );
}

function ImagePanel({ src, alt, caption }) {
  return (
    <div className="relative overflow-hidden rounded-[1.6rem] bg-slate-950">
      <img src={src} alt={alt} className="h-[310px] w-full object-cover" />
      <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700">
        {caption}
      </div>
    </div>
  );
}

function BookingStat({ label, value }) {
  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5">
      <div className="text-[11px] font-semibold uppercase tracking-[0.32em] text-champagne-200">{label}</div>
      <div className="mt-2 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}

function ContactCard({ title, value }) {
  return (
    <div className="rounded-[1.6rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur">
      <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">{title}</div>
      <div className="mt-3 text-base leading-7 text-slate-800">{value}</div>
    </div>
  );
}

function FooterGroup({ title, items }) {
  return (
    <div>
      <div className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{title}</div>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item) => (
          <a key={item} href="#" className="block transition hover:text-slate-950">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
      <path d="M10 1.5l2.59 5.25 5.79.84-4.19 4.08.99 5.76L10 14.71l-5.18 2.72.99-5.76L1.62 7.59l5.79-.84L10 1.5z" />
    </svg>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
