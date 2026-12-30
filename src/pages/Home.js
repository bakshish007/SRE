import React, { memo, useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
  animate,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowDown,
  Shield,
  Gauge,
  Thermometer,
  Train,
  Wrench,
  Headset,
  PackageCheck,
  Award,
  Users,
  CheckCircle,
  Settings,
  MessageCircle,
  MapPin,
} from 'lucide-react';

const WHATSAPP =
  'https://wa.me/918847518402?text=Hello%20Shree%20Radhe%20Engineers%2C%20I%20need%20a%20quotation.';

/* ---------------- helpers ---------------- */

const Reveal = ({ children, delay = 0, y = 36, className }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em]">
      {children}
    </motion.span>
  );
};

const ScrollWords = ({ text, className }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });
  const words = text.split(' ');
  if (reduce) return <p ref={ref} className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
};

const Counter = ({ value, suffix = '+' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

/* ---------------- data ---------------- */

const highlights = [
  {
    brand: 'Roxtec',
    title: 'Cable sealing that keeps water, fire & gas out',
    text: 'Modular EPDM cable transit and cutaway sealing systems for coaches, signalling rooms and substations — supply with installation support.',
    image: '/images/products/roxtec/cable%20transit%20systems.png',
    logo: '/images/products/roxtec/logo-roxtec-color.png',
    tags: ['Cable Transit', 'Cutaway Sealing', 'CTS Kits'],
    accent: 'bg-blue-600',
  },
  {
    brand: 'Danfoss',
    title: 'Pressure control for RMPU & LHB air-conditioning',
    text: 'Pressure transmitters, HP/LP cutout switches, KP79 over-heat protectors, filter driers and thermostatic expansion valves — genuine Danfoss make.',
    image: '/images/products/danfoss/aks-3000-pressure-sensors.png',
    logo: '/images/products/danfoss/Danfoss-Logo.svg',
    tags: ['Transmitters', 'KP79', 'Filter Driers', 'TXV'],
    accent: 'bg-red-600',
  },
  {
    brand: 'Beck',
    title: 'Differential pressure switches & complete DPS sets',
    text: 'Precision differential pressure monitoring, plus ready-to-fit DPS heater sets with wire, Harting pins, SS tube and clamps.',
    image: '/images/products/beck/differential%20pressure%20switch.png',
    logo: '/images/products/beck/beck_logo.webp',
    tags: ['DPS Switches', 'DPS Heater Sets'],
    accent: 'bg-emerald-600',
  },
  {
    brand: 'Daspass',
    title: 'Heating elements built for railway duty',
    text: 'M-type heaters and industrial heating elements for railway air-conditioning and equipment warming, supplied in bulk across India.',
    image: '/images/products/daspass/heating%20element.png',
    logo: '/images/products/daspass/daspass_logo.avif',
    tags: ['M-Type Heaters', 'Heating Elements'],
    accent: 'bg-orange-600',
  },
];

const moreProducts = [
  'AVM Anti-Vibration Pads',
  'Eliminator Filter Drier 164S',
  'HP / LP Cutout Switches',
  'Modular CTS Kits',
  'Copper Sockets',
  'Coils & Railway Spares',
];

const services = [
  {
    icon: PackageCheck,
    step: '01',
    title: 'Supply',
    text: 'Genuine Roxtec, Danfoss, Beck and Daspass material against railway purchase orders and OEM requirements, dispatched PAN-India from Kapurthala, Punjab.',
    bg: 'bg-secondary-900',
  },
  {
    icon: Wrench,
    step: '02',
    title: 'Installation',
    text: 'Cable sealing installation and commissioning support for coaches, signalling and electrical installations — prototype to bulk supply.',
    bg: 'bg-secondary-800',
  },
  {
    icon: Headset,
    step: '03',
    title: 'Technical Support',
    text: 'Selection help, equivalent-model guidance and after-supply support from a team that works only in railway and industrial components.',
    bg: 'bg-primary-600',
  },
];

const stats = [
  { value: 15, label: 'Years Experience', icon: Award },
  { value: 50, label: 'Projects Completed', icon: CheckCircle },
  { value: 50, label: 'Happy Clients', icon: Users },
  { value: 100, label: 'Solutions Delivered', icon: Settings },
];

const why = [
  {
    icon: Train,
    title: 'Railway-first focus',
    text: 'Production units, workshops, zonal railways and Metro — our range is built around how Indian Railways actually buys and maintains.',
  },
  {
    icon: Shield,
    title: 'Genuine OEM material',
    text: 'Authorised channel partner for Roxtec sealing solutions, with Danfoss, Beck and Daspass lines supplied as genuine make.',
  },
  {
    icon: Gauge,
    title: 'Complete sets, not parts',
    text: 'DPS sets with pins, tube and clamps; sealing kits ready to install — fewer vendors, fewer mismatches at site.',
  },
  {
    icon: MapPin,
    title: 'Kapurthala base, PAN-India supply',
    text: 'Based in Kapurthala, Punjab, supplying depots and workshops across India against tender and purchase order.',
  },
];

/* ---------------- sections ---------------- */

const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const lines = ['Components that', 'keep India’s', 'railways running.'];

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-secondary-950 text-white">
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
      >
        <img
          src="/vande_bharat_hd.jpg"
          alt="Vande Bharat train"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary-950/95 via-secondary-950/70 to-secondary-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-transparent to-secondary-950/40" />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="container-custom relative z-10 flex min-h-[100svh] flex-col justify-center pb-28 pt-32"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-primary-500" />
          Shree Radhe Engineers · Kapurthala
        </motion.p>

        <h1 className="font-display text-[13vw] font-extrabold leading-[0.98] sm:text-7xl lg:text-8xl">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${i === 2 ? 'text-primary-400' : ''}`}
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg"
        >
          Roxtec cable sealing, Danfoss pressure control, Beck switches and
          Daspass heaters — supplied to Indian Railways production units,
          workshops, zonal railways and OEMs.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600"
          >
            Get a Quote <ArrowRight className="h-5 w-5" />
          </Link>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp Us
          </a>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-semibold text-gray-100 underline decoration-primary-400 decoration-2 underline-offset-8 hover:text-white"
          >
            Explore Products
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300"
      >
        Scroll
        <motion.span
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-primary-400" />
        </motion.span>
      </motion.div>
    </section>
  );
};

const Marquee = () => {
  const items = ['Roxtec', 'Danfoss', 'Beck', 'Daspass', 'Indian Railways', 'Cable Sealing', 'Pressure Control', 'DPS Sets'];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-secondary-800 bg-secondary-950 py-4" aria-hidden="true">
      <div className="sre-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 whitespace-nowrap font-display text-lg font-bold uppercase tracking-wider text-gray-200">
                {item}
                <span className="h-2 w-2 rotate-45 bg-primary-500" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const HighlightCard = ({ item, index }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const flip = index % 2 === 1;

  return (
    <article
      ref={ref}
      className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${flip ? '' : ''}`}
    >
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <div className="group relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100">
          <div className="relative aspect-[4/3] overflow-hidden">
            <motion.img
              src={item.image}
              alt={`${item.brand} — ${item.title}`}
              loading="lazy"
              style={reduce ? undefined : { y: imgY, scale: 1.18 }}
              className="h-full w-full object-contain p-8 transition duration-500 group-hover:scale-[1.22]"
            />
          </div>
          <div className="absolute left-4 top-4 flex h-14 items-center rounded-xl bg-white/95 px-3 shadow">
            <img src={item.logo} alt={`${item.brand} logo`} className="max-h-10 w-auto object-contain" loading="lazy" />
          </div>
          <span className={`absolute bottom-4 left-4 rounded-full ${item.accent} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white`}>
            {item.brand}
          </span>
        </div>
      </Reveal>

      <div className={flip ? 'lg:order-1' : ''}>
        <Reveal>
          <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">
            0{index + 1} — {item.brand}
          </p>
          <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            {item.title}
          </h3>
          <p className="mt-4 max-w-lg leading-relaxed text-gray-600">{item.text}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100">
                {tag}
              </span>
            ))}
          </div>
          <Link
            to={`/quote?product=${encodeURIComponent(item.brand + ' - ' + item.title)}`}
            className="mt-7 inline-flex items-center gap-2 font-semibold text-secondary-900 underline decoration-primary-500 decoration-2 underline-offset-8 hover:text-primary-600"
          >
            Ask for a quote <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </article>
  );
};

const ServicesStack = () => (
  <section className="bg-secondary-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
    <div className="container-custom">
      <Reveal className="mb-12 max-w-2xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">What we do</p>
        <h2 className="mt-3 font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Supply. Install. Support.
        </h2>
        <p className="mt-4 text-gray-600">
          One vendor from tender to commissioning — scroll through how we work.
        </p>
      </Reveal>

      <div className="space-y-6">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="sticky"
            style={{ top: `${88 + i * 18}px` }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`${service.bg} overflow-hidden rounded-3xl p-8 text-white shadow-2xl sm:p-12`}
            >
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-2xl">
                  <service.icon className="h-10 w-10 text-primary-300" />
                  <h3 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-200">{service.text}</p>
                </div>
                <span className="font-display text-6xl font-extrabold text-white/15 sm:text-7xl">
                  {service.step}
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- page ---------------- */

const Home = memo(() => {
  useEffect(() => {
    document.title =
      'Roxtec & Danfoss Railway Supplier | Shree Radhe Engineers, Kapurthala';
  }, []);

  const progressRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <div ref={progressRef} className="overflow-x-clip bg-white text-left">
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-primary-500"
      />

      <Hero />
      <Marquee />

      {/* manifesto */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="container-custom">
          <Reveal>
            <p className="mb-6 font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">
              Why choose us
            </p>
          </Reveal>
          <ScrollWords
            text="For over 15 years, Shree Radhe Engineers has supplied premium industrial components to Indian Railways and leading OEMs — genuine material, complete sets, and support that stays after dispatch."
            className="max-w-5xl font-display text-3xl font-bold leading-snug text-secondary-950 sm:text-5xl sm:leading-tight"
          />
        </div>
      </section>

      {/* product showcase */}
      <section className="bg-gradient-to-b from-white via-orange-50/60 to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="container-custom">
          <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">
                Brands we deal in
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">
                Scroll the range
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-secondary-950 px-6 py-3 font-semibold text-white transition hover:bg-secondary-800"
            >
              All 18 Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="space-y-24 lg:space-y-32">
            {highlights.map((item, i) => (
              <HighlightCard key={item.brand} item={item} index={i} />
            ))}
          </div>

          <Reveal className="mt-20">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-sm font-bold uppercase tracking-widest text-gray-500">
                Also supplied:
              </span>
              {moreProducts.map((name) => (
                <Link
                  key={name}
                  to={`/quote?product=${encodeURIComponent(name)}`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-secondary-900 shadow ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:ring-primary-300"
                >
                  {name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* counters */}
      <section className="relative overflow-hidden bg-secondary-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/Vande-Bharat-Train.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container-custom relative">
          <Reveal className="mb-14 text-center">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
              Our <span className="text-primary-400">Impact</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-300">
              Numbers that speak to our commitment to excellence and reliability.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1} className="text-center">
                <stat.icon className="mx-auto h-8 w-8 text-primary-400" />
                <div className="mt-3 font-display text-5xl font-extrabold text-white sm:text-6xl">
                  <Counter value={stat.value} />
                </div>
                <p className="mt-2 text-sm font-medium text-gray-300">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ServicesStack />

      {/* why SRE */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="container-custom">
          <Reveal className="mb-12 max-w-2xl">
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">
              Shree Radhe Engineers
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-gray-900 sm:text-5xl">
              Built for railway buying
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 44, rotate: i % 2 ? 1.2 : -1.2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="rounded-3xl bg-secondary-50 p-7 ring-1 ring-gray-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-950 text-primary-400">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary-500 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-secondary-950/20 blur-3xl" />
        <div className="container-custom relative text-center">
          <Reveal>
            <Thermometer className="mx-auto h-10 w-10 opacity-80" />
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
              Have a tender, PO or requirement?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-primary-50">
              Send the product, quantity and delivery location — we will come
              back with a quotation. Fastest on WhatsApp.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-secondary-950 px-8 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp: +91 88475-18402
              </a>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-primary-700 shadow-xl transition hover:-translate-y-0.5"
              >
                Request a Quote <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <p className="mt-6 text-sm text-primary-100">
              er.shreeradhe@gmail.com · Kapurthala, Punjab — 144601
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
});

export default Home;
