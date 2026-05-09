import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Apple,
  BellRing,
  Bluetooth,
  ChevronDown,
  Droplets,
  HeartPulse,
  Leaf,
  Menu,
  Moon,
  Play,
  Recycle,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Watch,
  X,
  Zap,
} from 'lucide-react'
import bottleImage from './assets/waterlife-bottle.png'

const navLinks = ['Producto', 'Funciones', 'Sabores', 'Precios', 'FAQ']

const features = [
  {
    icon: BellRing,
    title: 'Recordatorios inteligentes',
    text: 'WaterLife aprende tus horarios y envia senales por luz, vibracion o app justo cuando tu consumo baja. Puedes ajustar intensidad, frecuencia y momentos de silencio.',
    animation: 'pulse',
  },
  {
    icon: Activity,
    title: 'App de seguimiento',
    text: 'La app convierte cada sorbo en progreso visible: metas por dia, historial semanal, rachas y recomendaciones simples segun actividad, clima y rutina.',
    animation: 'chart',
  },
  {
    icon: Apple,
    title: 'Sabores naturales',
    text: 'Los pods aromaticos activan la percepcion de sabor sin azucar. Cambia entre lulo, maracuya, gulupa o mezclas tropicales y regula la intensidad.',
    animation: 'flavor',
  },
  {
    icon: Trophy,
    title: 'Gamificacion',
    text: 'Rachas, logros y pequenos retos hacen que el habito sea mas facil de sostener. Cada objetivo cumplido refuerza tu constancia sin presion.',
    animation: 'trophy',
  },
  {
    icon: Recycle,
    title: 'Diseno reutilizable',
    text: 'Cuerpo durable, piezas reemplazables y pods compactos reducen residuos de botellas desechables mientras mantienen una experiencia premium diaria.',
    animation: 'cycle',
  },
  {
    icon: Watch,
    title: 'Salud y fitness',
    text: 'Conecta hidratacion con movimiento, descanso y bienestar. WaterLife prepara metas mas inteligentes para dias de oficina, entrenamiento o calor.',
    animation: 'sync',
  },
]

const flavors = ['Lulo', 'Maracuya', 'Gulupa', 'Frutas tropicales']

const steps = [
  ['Llena la botella', 'Agrega agua fresca y ajusta tu meta diaria.'],
  ['Activa el sabor', 'Inserta un pod natural y regula la intensidad.'],
  ['Recibe recordatorios', 'WaterLife te acompana con senales discretas.'],
  ['Mejora tu hidratacion', 'La app celebra progreso y corrige olvidos.'],
]

const benefits = [
  ['Mas energia', Zap],
  ['Mejor concentracion', Sparkles],
  ['Menos consumo de azucar', ShieldCheck],
  ['Habitos saludables', HeartPulse],
  ['Cuidado del medio ambiente', Leaf],
]

const testimonials = [
  {
    name: 'Camila Rojas',
    role: 'Product designer',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80',
    text: 'Deje de comprar gaseosas en la oficina. Los recordatorios se sienten elegantes, no invasivos.',
  },
  {
    name: 'Andres Mejia',
    role: 'Runner amateur',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80',
    text: 'La app me ayudo a entender cuanto tomaba realmente. En dos semanas ya tenia una rutina.',
  },
  {
    name: 'Valentina Arias',
    role: 'Wellness coach',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    text: 'Los sabores tropicales hacen que tomar agua sea una experiencia, no una tarea pendiente.',
  },
]

const plans = [
  {
    name: 'Plan Basico',
    price: '$89',
    detail: 'Botella inteligente + app WaterLife',
    perks: ['Recordatorios LED', 'Meta diaria', 'Cable de carga magnetico'],
  },
  {
    name: 'Plan Premium',
    price: '$129',
    detail: 'Botella Pro + pack de sabores inicial',
    perks: ['Sensor avanzado', 'Pods x 6', 'Integracion fitness'],
    featured: true,
  },
  {
    name: 'Sabores mensual',
    price: '$14',
    detail: 'Pods naturales entregados cada mes',
    perks: ['4 sabores rotativos', 'Sin azucar', 'Pausa cuando quieras'],
  },
]

const faqs = [
  ['WaterLife necesita internet?', 'No para recordatorios basicos. La app usa Bluetooth y sincroniza datos cuando el telefono esta cerca.'],
  ['Los sabores tienen azucar?', 'No. Los pods trabajan con aroma natural para dar sensacion de sabor sin endulzar el agua.'],
  ['Cuanto dura la bateria?', 'Hasta 12 dias con uso promedio y carga magnetica rapida.'],
  ['Es apta para deporte?', 'Si. El cuerpo es resistente, reutilizable y pensado para trabajo, entrenamiento y viajes.'],
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeader({ eyebrow, title, text }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center">
      <span className="text-sm font-semibold uppercase text-cyan-600 dark:text-cyan-300">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 md:text-5xl dark:text-white">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{text}</p>}
    </Reveal>
  )
}

function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white">
          <span className="grid size-9 place-items-center rounded-lg bg-slate-950 text-cyan-200 dark:bg-cyan-300 dark:text-slate-950">
            <Droplets size={20} />
          </span>
          WaterLife
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-slate-600 transition hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-200"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            aria-label="Cambiar modo oscuro"
            className="grid size-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#precios"
            className="hidden rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cyan-700 md:inline-flex dark:bg-cyan-300 dark:text-slate-950"
          >
            Preordenar
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Abrir menu"
            className="grid size-10 place-items-center rounded-lg border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-white/10 dark:bg-slate-950">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden bg-[#f4fbff] pt-24 dark:bg-[#041018]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.28),transparent_30%),radial-gradient(circle_at_78%_14%,rgba(56,189,248,0.24),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.95),rgba(218,246,255,0.62))] dark:bg-[radial-gradient(circle_at_22%_22%,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_78%_14%,rgba(52,211,153,0.14),transparent_28%),linear-gradient(135deg,#041018,#071827)]" />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-300/30 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 md:grid-cols-[1fr_0.86fr] lg:px-8">
        <Reveal className="pt-8 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-white/70 px-3 py-2 text-sm font-semibold text-cyan-800 shadow-sm backdrop-blur dark:border-cyan-300/20 dark:bg-white/10 dark:text-cyan-100">
            <Bluetooth size={16} /> Wellness tech para cada dia
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
            Transforma tu hidratacion con WaterLife
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:mx-0 dark:text-slate-300">
            La botella inteligente que convierte el habito de tomar agua en una experiencia saludable y tecnologica.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#precios"
              className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-6 py-4 font-semibold text-white shadow-xl shadow-cyan-900/10 transition hover:-translate-y-1 hover:bg-cyan-700 dark:bg-cyan-300 dark:text-slate-950"
            >
              Comprar ahora
            </a>
            <a
              href="#demostracion"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-6 py-4 font-semibold text-slate-900 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              <Play size={18} /> Ver demostracion
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 text-left">
            {['92% mas constancia', '0g azucar', '12 dias bateria'].map((stat) => (
              <div key={stat} className="rounded-lg border border-white/60 bg-white/65 p-4 backdrop-blur dark:border-white/10 dark:bg-white/10">
                <p className="text-sm font-semibold text-slate-950 dark:text-white">{stat}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-lg">
          <motion.div
            className="absolute inset-x-8 bottom-10 h-36 rounded-full bg-cyan-400/30 blur-3xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            src={bottleImage}
            alt="Render premium de la botella inteligente WaterLife"
            className="relative z-10 mx-auto max-h-[620px] w-auto drop-shadow-2xl"
            animate={{ y: [0, -18, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Reveal>
      </div>
    </section>
  )
}

function ProblemSolution() {
  const problems = ['Olvidan tomar agua', 'Consumen bebidas azucaradas', 'No sostienen habitos saludables']
  const solutions = ['Recordatorios inteligentes', 'Seguimiento de hidratacion', 'Experiencia sensorial natural']

  return (
    <section id="producto" className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Problema y solucion"
          title="Hidratacion constante, sin friccion"
          text="WaterLife cambia el momento de tomar agua con senales utiles, datos simples y sabores que reducen la tentacion del azucar."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {[['El problema', problems, 'bg-slate-950 text-white'], ['La solucion', solutions, 'bg-cyan-50 text-slate-950 dark:bg-cyan-300']].map(([title, items, tone]) => (
            <Reveal key={title} className={`rounded-lg p-7 ${tone}`}>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg bg-white/12 p-4">
                    <Droplets size={18} />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="funciones" className="bg-slate-50 py-24 dark:bg-[#07131d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Funcionalidades"
          title="Tecnologia discreta para un habito poderoso"
          text="Cada detalle esta disenado para que tomar agua sea automatico, medible y agradable."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text, animation }, index) => (
            <Reveal key={title} delay={index * 0.03} className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
              <div className="mb-6 flex items-start justify-between gap-4">
                <motion.div whileHover={{ rotate: 8, scale: 1.08 }} className="grid size-12 place-items-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-300 dark:text-slate-950">
                  <Icon size={22} />
                </motion.div>
                <FeatureAnimation type={animation} />
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-3 min-h-32 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureAnimation({ type }) {
  if (type === 'pulse') {
    return (
      <div className="relative grid h-16 w-24 place-items-center overflow-hidden rounded-lg bg-cyan-50 dark:bg-cyan-300/10">
        {[0, 0.7, 1.4].map((delay) => (
          <motion.span
            key={delay}
            className="absolute size-8 rounded-full border border-cyan-400"
            animate={{ scale: [0.4, 1.9], opacity: [0.8, 0] }}
            transition={{ duration: 2.1, delay, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
        <BellRing size={19} className="relative z-10 text-cyan-700 dark:text-cyan-200" />
      </div>
    )
  }

  if (type === 'chart') {
    return (
      <div className="flex h-16 w-24 items-end gap-1.5 rounded-lg bg-cyan-50 p-3 dark:bg-cyan-300/10">
        {[38, 58, 44, 74, 92].map((height, index) => (
          <motion.span
            key={height}
            className="w-full rounded-t bg-cyan-500"
            initial={{ height: 8 }}
            whileInView={{ height }}
            viewport={{ once: false }}
            transition={{ duration: 0.9, delay: index * 0.12, repeat: Infinity, repeatType: 'reverse', repeatDelay: 1.1 }}
          />
        ))}
      </div>
    )
  }

  if (type === 'flavor') {
    return (
      <div className="relative h-16 w-24 overflow-hidden rounded-lg bg-gradient-to-br from-emerald-50 to-cyan-100 dark:from-emerald-300/10 dark:to-cyan-300/10">
        {['bg-emerald-400', 'bg-cyan-400', 'bg-lime-400', 'bg-sky-400'].map((color, index) => (
          <motion.span
            key={color}
            className={`absolute bottom-2 size-3 rounded-full ${color}`}
            style={{ left: `${18 + index * 16}%` }}
            animate={{ y: [0, -34, 0], opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 2.4, delay: index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    )
  }

  if (type === 'trophy') {
    return (
      <div className="relative grid h-16 w-24 place-items-center rounded-lg bg-cyan-50 dark:bg-cyan-300/10">
        <motion.div
          animate={{ rotate: [-5, 5, -5], scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-emerald-500"
        >
          <Trophy size={25} />
        </motion.div>
        <motion.span
          className="absolute right-4 top-3 rounded bg-emerald-400 px-1.5 py-0.5 text-[10px] font-bold text-slate-950"
          animate={{ y: [4, -3, 4], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          +1
        </motion.span>
      </div>
    )
  }

  if (type === 'cycle') {
    return (
      <div className="grid h-16 w-24 place-items-center rounded-lg bg-emerald-50 dark:bg-emerald-300/10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          className="text-emerald-600 dark:text-emerald-300"
        >
          <Recycle size={28} />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative h-16 w-24 overflow-hidden rounded-lg bg-cyan-50 dark:bg-cyan-300/10">
      <motion.span
        className="absolute left-3 top-5 h-2 w-2 rounded-full bg-cyan-500"
        animate={{ x: [0, 64, 0], opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute left-4 top-7 h-px w-16 bg-cyan-300" />
      <HeartPulse className="absolute right-3 top-5 text-cyan-700 dark:text-cyan-200" size={21} />
    </div>
  )
}

function Sensory() {
  return (
    <section id="sabores" className="overflow-hidden bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold uppercase text-cyan-600 dark:text-cyan-300">Experiencia sensorial</span>
          <h2 className="mt-3 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl dark:text-white">
            Sabores tropicales, agua limpia y cero azucar
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Pods aromaticos que elevan el ritual de hidratacion con lulo, maracuya, gulupa y mezclas de frutas tropicales colombianas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {flavors.map((flavor) => (
              <motion.span
                key={flavor}
                whileHover={{ y: -4 }}
                className="rounded-lg border border-cyan-200 bg-cyan-50 px-4 py-3 font-semibold text-cyan-900 dark:border-cyan-300/20 dark:bg-cyan-300/10 dark:text-cyan-100"
              >
                {flavor}
              </motion.span>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative min-h-[420px]">
          <div className="absolute inset-0 rounded-lg bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.32),transparent_62%)]" />
          <div className="relative grid h-full place-items-center rounded-lg border border-white/50 bg-white/40 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="grid grid-cols-2 gap-4">
              {flavors.map((flavor, index) => (
                <motion.div
                  key={flavor}
                  animate={{ y: [0, index % 2 ? 12 : -12, 0] }}
                  transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
                  className="aspect-square rounded-lg border border-white/70 bg-gradient-to-br from-white to-cyan-100 p-5 shadow-xl dark:border-white/10 dark:from-white/10 dark:to-cyan-300/20"
                >
                  <Sparkles className="text-cyan-600 dark:text-cyan-200" />
                  <p className="mt-10 text-xl font-semibold text-slate-950 dark:text-white">{flavor}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="demostracion" className="bg-slate-50 py-24 dark:bg-[#07131d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="How it works" title="De botella a sistema de bienestar" />
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.05} className="relative rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <span className="grid size-10 place-items-center rounded-lg bg-slate-950 font-semibold text-white dark:bg-cyan-300 dark:text-slate-950">
                {index + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function BenefitsAndApp() {
  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold uppercase text-cyan-600 dark:text-cyan-300">Beneficios</span>
          <h2 className="mt-3 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl dark:text-white">
            Tu cuerpo nota la diferencia cuando el habito se sostiene
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map(([benefit, Icon]) => (
              <div key={benefit} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <Icon className="text-cyan-600 dark:text-cyan-300" size={20} />
                <span className="font-semibold text-slate-900 dark:text-white">{benefit}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mx-auto w-full max-w-sm">
          <div className="rounded-[2rem] border-8 border-slate-900 bg-slate-950 p-4 shadow-2xl dark:border-slate-800">
            <div className="rounded-[1.35rem] bg-gradient-to-b from-cyan-50 to-white p-5 dark:from-slate-900 dark:to-slate-950">
              <div className="mx-auto mb-5 h-1.5 w-20 rounded-full bg-slate-300 dark:bg-white/20" />
              <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-200">WaterLife App</p>
              <h3 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">73% completado</h3>
              <div className="mt-6 h-3 rounded-full bg-slate-200 dark:bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '73%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  className="h-full rounded-full bg-cyan-500"
                />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {['1.6L hoy', 'Racha 9 dias', 'Lulo activo', 'Prox. 20 min'].map((item) => (
                  <div key={item} className="rounded-lg bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm dark:bg-white/10 dark:text-white">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="bg-slate-50 py-24 dark:bg-[#07131d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Testimonios" title="Un cambio pequeno que se siente todos los dias" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <Reveal key={item.name} className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <div className="flex gap-1 text-emerald-500">
                {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={17} fill="currentColor" />)}
              </div>
              <p className="mt-5 leading-7 text-slate-700 dark:text-slate-200">"{item.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={item.img} alt={`Foto placeholder de ${item.name}`} className="size-12 rounded-lg object-cover" />
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WellnessTech() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold uppercase text-cyan-300">Wellness tech</span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
            WaterLife no vende solo una botella. Disena una forma mejor de cuidarte.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Tecnologia invisible, ritual sensorial y sostenibilidad en un producto creado para acompanar trabajo, deporte, estudio y descanso.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="precios" className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Precios" title="Elige como empezar tu rutina WaterLife" />
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <Reveal key={plan.name} className={`rounded-lg border p-7 ${plan.featured ? 'border-cyan-300 bg-slate-950 text-white shadow-2xl shadow-cyan-900/20' : 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white'}`}>
              {plan.featured && <span className="rounded-lg bg-cyan-300 px-3 py-1 text-sm font-semibold text-slate-950">Mas elegido</span>}
              <h3 className="mt-5 text-2xl font-semibold">{plan.name}</h3>
              <p className="mt-3 text-sm opacity-75">{plan.detail}</p>
              <p className="mt-6 text-5xl font-semibold">{plan.price}</p>
              <ul className="mt-7 space-y-3">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-cyan-400" />
                    {perk}
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`mt-8 inline-flex w-full justify-center rounded-lg px-5 py-3 font-semibold transition hover:-translate-y-1 ${plan.featured ? 'bg-cyan-300 text-slate-950' : 'bg-slate-950 text-white dark:bg-cyan-300 dark:text-slate-950'}`}>
                Comprar ahora
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [active, setActive] = useState(0)

  return (
    <section id="faq" className="bg-slate-50 py-24 dark:bg-[#07131d]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="FAQ" title="Preguntas frecuentes" />
        <div className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5">
              <button
                type="button"
                onClick={() => setActive(active === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-slate-950 dark:text-white"
              >
                {question}
                <ChevronDown className={`shrink-0 transition ${active === index ? 'rotate-180' : ''}`} size={19} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: active === index ? 'auto' : 0, opacity: active === index ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 leading-7 text-slate-600 dark:text-slate-300">{answer}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section id="cta" className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-lg bg-[radial-gradient(circle_at_25%_20%,rgba(34,211,238,0.35),transparent_30%),linear-gradient(135deg,#06131d,#0b2533)] p-8 text-center text-white md:p-16">
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">Empieza hoy a transformar tu hidratacion.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cyan-50">
            Preordena WaterLife y recibe acceso anticipado a la app, pack sensorial y beneficios de lanzamiento.
          </p>
          <a href="#precios" className="mt-8 inline-flex rounded-lg bg-cyan-300 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1">
            Reservar WaterLife
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white">
            <Droplets className="text-cyan-500" /> WaterLife
          </div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
            Hidratacion inteligente, sabores naturales y tecnologia para bienestar cotidiano.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-950 dark:text-white">Redes</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Instagram · TikTok · LinkedIn</p>
          </div>
          <div>
            <p className="font-semibold text-slate-950 dark:text-white">Contacto</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">hola@waterlife.co</p>
          </div>
          <form>
            <p className="font-semibold text-slate-950 dark:text-white">Newsletter</p>
            <div className="mt-3 flex gap-2">
              <input className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="Tu email" />
              <button className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-cyan-300 dark:text-slate-950" type="submit">
                Unirme
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">Terminos · Privacidad</p>
          </form>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <ProblemSolution />
        <Features />
        <Sensory />
        <HowItWorks />
        <BenefitsAndApp />
        <Testimonials />
        <WellnessTech />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
