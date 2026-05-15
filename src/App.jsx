import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Music2,
  PartyPopper,
  Play,
  Sparkles,
  Users,
} from 'lucide-react'

const socialLinks = [
  {
    label: 'Instagram',
    handle: '@payosflamenkos',
    href: 'https://www.instagram.com/payosflamenkos?igsh=ZzJobjc1cm92NWg2',
    icon: '/media/branding/instagram.png',
  },
  {
    label: 'TikTok',
    handle: '@payosflamenkitos',
    href: 'https://www.tiktok.com/@payosflamenkitos?_r=1&_t=ZN-96NIix7y27i',
    icon: '/media/branding/tiktok.png',
  },
]

const storyCards = [
  {
    title: 'Entre colegas',
    copy: 'Nos mueve la musica y nos gusta la fiesta, asi que llevamos nuestras canciones a cualquier sitio donde apetezca montar un buen ambiente.',
    icon: Users,
  },
  {
    title: 'Canciones de siempre',
    copy: 'Rumbas, flamenco y himnos populares que la gente reconoce al segundo y acaba cantando a coro.',
    icon: Music2,
  },
  {
    title: 'Fiestas privadas',
    copy: 'Cumples, bares, reuniones y cualquier plan donde haga falta calor, cercania y ritmo de verdad.',
    icon: PartyPopper,
  },
  {
    title: 'La voluntad',
    copy: 'Cobramos la voluntad porque lo importante es disfrutar, cantar y dejar buen ambiente detras.',
    icon: Sparkles,
  },
]

const artistTags = [
  'Estopa',
  'Melendi',
  'Camela',
  'Los Chichos',
  'Fito y Fitipaldis',
  'Extremoduro',
  'Gipsy Kings',
  'Los Delinquentes',
  'Manzanita',
  'Manuel Carrasco',
  'Pepe y Vizio',
  'El Barrio',
  'Los Rebujitos',
  'Rumba antigua',
]

const performances = [
  {
    title: 'Voz y compas',
    subtitle: 'Una tarjeta centrada en la voz, el cajon y ese punto cercano del directo.',
    badge: 'En escena',
    href: socialLinks[1].href,
    poster: '/media/concerts/concierto-voz.png',
    imageClass: 'object-left',
  },
  {
    title: 'Guitarra al frente',
    subtitle: 'Aqui la guitarra tiene su propio espacio para que la seccion respire mejor.',
    badge: 'Guitarra',
    href: socialLinks[0].href,
    poster: '/media/concerts/concierto-guitarra.png',
    imageClass: 'object-right',
  },
  {
    title: 'Los dos en directo',
    subtitle: 'Una tercera imagen con el duo completo para que se vea la formacion real.',
    badge: 'Duo',
    href: socialLinks[1].href,
    poster: '/media/concerts/concierto-duo.png',
    imageClass: 'object-center',
  },
]

const ambientBulbs = [
  { left: '7%', top: '7%', size: 10, duration: 6.4, delay: 0.3 },
  { left: '14%', top: '11%', size: 8, duration: 7.2, delay: 1.1 },
  { left: '22%', top: '8%', size: 12, duration: 6.8, delay: 0.7 },
  { left: '30%', top: '10%', size: 9, duration: 7.8, delay: 1.6 },
  { left: '39%', top: '7%', size: 11, duration: 7.1, delay: 0.4 },
  { left: '49%', top: '10%', size: 8, duration: 6.7, delay: 1.8 },
  { left: '57%', top: '6%', size: 10, duration: 6.5, delay: 0.9 },
  { left: '66%', top: '10%', size: 11, duration: 7.6, delay: 1.3 },
  { left: '74%', top: '8%', size: 9, duration: 7.3, delay: 0.2 },
  { left: '83%', top: '11%', size: 10, duration: 6.9, delay: 1.4 },
  { left: '91%', top: '7%', size: 12, duration: 7.7, delay: 0.5 },
]

const atmospherePills = [
  'Rumba de barrio',
  'Fiestas privadas',
  'Logrono',
  'La Rioja',
  'Buen ambiente',
]

function SectionHeading({ eyebrow, title, copy, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-amber-50/78 sm:text-lg">{copy}</p>
    </div>
  )
}

function SocialButton({ link }) {
  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center gap-4 rounded-full border border-amber-200/15 bg-black/35 px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-amber-300/45 hover:bg-amber-300/10 hover:shadow-[0_0_35px_rgba(255,194,82,0.25)]"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-200/20 bg-white/92 shadow-[0_0_24px_rgba(255,189,73,0.35)]">
        <img src={link.icon} alt={`Logo de ${link.label}`} className="h-7 w-7 object-contain" />
      </span>
      <span className="text-left">
        <span className="block text-base font-semibold text-white">{link.label}</span>
        <span className="block text-xs uppercase tracking-[0.24em] text-amber-100/60">
          {link.handle}
        </span>
      </span>
      <ArrowUpRight className="ml-1 h-5 w-5 text-amber-200/60 transition group-hover:text-amber-100" />
    </motion.a>
  )
}

function VideoCard({ performance, index }) {
  return (
    <motion.a
      href={performance.href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-amber-200/12 bg-[#100804]/80 text-left shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
    >
      <img
        src={performance.poster}
        alt={`Vista previa de ${performance.title}`}
        className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${performance.imageClass ?? 'object-center'}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080402] via-[#080402]/24 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/55 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full border border-amber-300/30 bg-amber-300/12 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-amber-100">
        {performance.badge}
      </span>
      <div className="absolute inset-x-5 bottom-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-black text-white">{performance.title}</p>
            <p className="mt-2 max-w-[18rem] text-sm leading-6 text-amber-50/74">
              {performance.subtitle}
            </p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/30 bg-black/45 shadow-[0_0_30px_rgba(255,189,73,0.18)] transition group-hover:scale-110 group-hover:border-amber-200/60 group-hover:shadow-[0_0_38px_rgba(255,189,73,0.4)]">
            <Play className="h-5 w-5 fill-amber-100 text-amber-100" />
          </span>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-100/72">
          Ver en redes
          <ExternalLink className="h-4 w-4" />
        </div>
      </div>
    </motion.a>
  )
}

function FeaturedMoment() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto mt-14 max-w-6xl"
    >
      <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(255,180,58,0.18),transparent_68%)] blur-3xl" />
      <div className="absolute left-1/2 top-6 h-48 w-48 -translate-x-1/2 rounded-full bg-amber-300/12 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2.25rem] border border-amber-200/14 bg-black/30 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.7rem]">
          <img
            src="/media/concerts/concierto-duo.png"
            alt="Payos Flamenkitos en concierto"
            className="h-[32rem] w-full object-cover object-center sm:h-[40rem]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,1,0.05)_0%,rgba(5,3,1,0.1)_38%,rgba(5,3,1,0.82)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <p className="section-kicker">Momento De Directo</p>
            <h3 className="mt-4 max-w-3xl text-3xl font-black text-white sm:text-5xl">
              Musica espanola de siempre, palmas cerca y ese calor de taberna que no se fuerza.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-amber-50/78 sm:text-base">
              Una imagen grande, calida y con humo detras para que el grupo respire escenario desde
              el centro de la web.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function App() {
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 700], [0, 140])
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0.42])
  const backgroundY = useTransform(scrollY, [0, 1200], [0, 120])
  const backgroundScale = useTransform(scrollY, [0, 1000], [1, 1.08])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050301] text-[#f8e9cf]">
      <motion.div
        style={{ y: backgroundY, scale: backgroundScale }}
        className="fixed inset-0 -z-30 bg-cover bg-center bg-no-repeat"
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url('/media/backgrounds/taberna-payos.png')" }}
        />
      </motion.div>

      <div className="pointer-events-none fixed inset-0 -z-20 bg-[linear-gradient(180deg,rgba(5,3,1,0.68)_0%,rgba(5,3,1,0.86)_42%,rgba(5,3,1,0.98)_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,186,79,0.12),transparent_35%),radial-gradient(circle_at_bottom,rgba(219,119,6,0.08),transparent_40%)]" />
        <div className="smoke-orb left-[-10rem] top-[16%]" />
        <div className="smoke-orb smoke-delay right-[-8rem] top-[34%]" />
        <div className="smoke-orb smoke-slow bottom-[8%] left-[12%]" />

        {ambientBulbs.map((bulb, index) => (
          <span
            key={bulb.left}
            className="bulb-glow"
            style={{
              left: bulb.left,
              top: bulb.top,
              width: `${bulb.size}px`,
              height: `${bulb.size}px`,
              animationDuration: `${bulb.duration}s`,
              animationDelay: `${bulb.delay}s`,
              opacity: 0.82 - index * 0.03,
            }}
          />
        ))}

        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={`ember-${index}`}
            className="ember"
            style={{
              left: `${(index * 11 + 7) % 100}%`,
              top: `${(index * 13 + 18) % 95}%`,
              width: `${(index % 3) + 2}px`,
              height: `${(index % 3) + 2}px`,
              animationDuration: `${12 + (index % 5) * 2.5}s`,
              animationDelay: `${index * 0.55}s`,
            }}
          />
        ))}
      </div>

      <main className="relative">
        <section className="relative flex min-h-screen items-end">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              className="relative z-10 max-w-3xl"
            >
              <p className="section-kicker">Rumba Flamenca · Fiestas Privadas · Logrono</p>
              <h1 className="title-flamenco film-shadow mt-6 text-[4.5rem] uppercase leading-[0.82] text-white sm:text-[6.5rem] lg:text-[8.75rem]">
                <span className="block">Payos</span>
                <span className="block text-[#f8bb4e]">Flamenkitos</span>
              </h1>
              <p className="mt-7 max-w-2xl text-xl font-semibold leading-8 text-[#f6e8ca] sm:text-2xl">
                Rumbas, flamenco y canciones de siempre para fiestas inolvidables.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-amber-50/76 sm:text-lg">
                Dos chavales de Logrono llevando la fiesta a cualquier rincon de La Rioja.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                {socialLinks.map((link) => (
                  <SocialButton key={link.label} link={link} />
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                {atmospherePills.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-amber-200/12 bg-black/24 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-100/70 backdrop-blur-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative mx-auto w-full max-w-2xl"
            >
              <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-amber-300/15 blur-3xl" />
              <div className="absolute -right-6 bottom-4 h-52 w-52 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="panel-warm relative overflow-hidden rounded-[2.3rem] p-3 sm:p-5">
                <div className="relative overflow-hidden rounded-[1.9rem] border border-amber-200/10">
                  <img
                    src="/media/branding/payos-flamencos-dibujo.png"
                    alt="Ilustracion de Payos Flamenkitos"
                    className="h-[30rem] w-full bg-[#070401] object-contain p-2 sm:h-[36rem] sm:p-4"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,1,0.18)_0%,rgba(5,3,1,0.06)_42%,rgba(5,3,1,0.76)_100%)]" />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 1.2, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 right-4 hidden w-36 rounded-[1.6rem] border border-amber-200/12 bg-black/45 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:block"
              >
                <img
                  src="/media/branding/payos-logo-circle.jpg"
                  alt="Logo de Payos Flamenkitos"
                  className="w-full rounded-[1.2rem]"
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-full border border-amber-200/10 bg-black/28 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-amber-100/58 backdrop-blur-md"
            >
              Baja y siente el ambiente
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-10">
          <SectionHeading
            eyebrow="Quienes Somos"
            title="Cercania, rumba y ganas de que cualquier noche acabe en fiesta."
            copy="No somos una banda de escenario frio. Somos Marcos y Pablo, dos chavales de Logrono que tiran de guitarra, voz y canciones de siempre para convertir una reunion normal en un rato que se recuerda."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
              className="panel-warm rounded-[2rem] p-7 sm:p-9"
            >
              <div className="space-y-5 text-base leading-8 text-amber-50/80 sm:text-lg">
                <p>
                  Somos Marcos y Pablo, dos chavales de Logrono que empezaron cantando entre
                  amigos, con una guitarra y ganas de pasar un buen rato.
                </p>
                <p>
                  Nos mueve la musica espanola de siempre: rumbas, flamenco, canciones que conoce
                  todo el mundo y ese ambiente que convierte cualquier noche en una fiesta
                  improvisada.
                </p>
                <p>
                  Tocamos en cumpleanos, fiestas privadas, bares y reuniones por toda La Rioja.
                </p>
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-amber-300/18 bg-amber-300/10 p-5 text-sm uppercase tracking-[0.24em] text-amber-100/80 shadow-[0_0_30px_rgba(255,189,73,0.08)]">
                Cobramos la voluntad, porque lo importante para nosotros es disfrutar, cantar y
                crear buen ambiente.
              </div>
            </motion.article>

            <div className="grid gap-4 sm:grid-cols-2">
              {storyCards.map((card, index) => {
                const Icon = card.icon

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    whileHover={{ y: -6 }}
                    className="panel-warm rounded-[1.8rem] p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/12 text-amber-100 shadow-[0_0_22px_rgba(255,189,73,0.18)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-black text-white">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-amber-50/72">{card.copy}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="panel-warm rounded-[2.4rem] p-7 sm:p-10"
          >
            <SectionHeading
              eyebrow="Artistas Que Tocamos"
              title="Un repertorio de barra, palmas y canciones que todo el mundo termina cantando."
              copy="Del flamenco callejero a la rumba mas popular. Lo importante no es solo la lista, es como suena cuando la tocamos cerca de la gente."
            />

            <div className="mt-10 flex flex-wrap gap-3">
              {artistTags.map((artist, index) => (
                <motion.span
                  key={artist}
                  whileHover={{ y: -4, scale: 1.03 }}
                  animate={{ y: [0, index % 2 === 0 ? -4 : -2, 0] }}
                  transition={{
                    duration: 5 + (index % 4),
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.15,
                  }}
                  className="rounded-full border border-amber-300/18 bg-black/30 px-4 py-3 text-sm font-semibold text-amber-50/86 shadow-[0_10px_24px_rgba(0,0,0,0.24)] backdrop-blur-md sm:text-base"
                >
                  {artist}
                </motion.span>
              ))}
            </div>

            <p className="mt-8 text-sm leading-7 text-amber-50/64 sm:text-base">
              Y si en medio del bolo alguien grita otra de las de siempre, lo normal es que nos
              metamos de cabeza.
            </p>
          </motion.div>
        </section>

        <section className="px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Foto Del Grupo"
            title="Una imagen central grande, calida y con presencia de directo."
            copy="Aqui la web se para un segundo para ensenar al grupo con ese brillo de bombilla vieja, humo suave y sensacion de noche viva."
            align="center"
          />
          <FeaturedMoment />
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Videos"
            title="Imagenes reales del concierto, sin repetir logos por toda la seccion."
            copy="He cambiado las tarjetas para que una se centre en ti, otra en la guitarra y otra en los dos juntos, usando fotogramas reales del concierto y manteniendo la web ligera."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {performances.map((performance, index) => (
              <VideoCard key={performance.title} performance={performance} index={index} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-amber-200/14 bg-[linear-gradient(135deg,rgba(21,10,4,0.9),rgba(6,3,1,0.96))] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.5)] sm:p-12"
          >
            <div className="absolute -right-16 top-0 h-56 w-56 rounded-full bg-amber-300/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-orange-500/8 blur-3xl" />

            <div className="relative max-w-4xl">
              <p className="section-kicker">Contacto</p>
              <h2 className="mt-4 text-4xl font-black text-white sm:text-6xl">
                Quieres este ambiente en tu fiesta?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-amber-50/78 sm:text-lg">
                Si quieres rumba, cercania y canciones que levanten la mesa, escribenos. Estamos
                en Logrono y nos movemos por toda La Rioja.
              </p>
            </div>

            <div className="relative mt-10 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.6rem] border border-amber-200/12 bg-black/24 p-5 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-100/56">
                  Instagram
                </p>
                <a
                  href={socialLinks[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-white transition hover:text-amber-100"
                >
                  {socialLinks[0].handle}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="rounded-[1.6rem] border border-amber-200/12 bg-black/24 p-5 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-100/56">
                  TikTok
                </p>
                <a
                  href={socialLinks[1].href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-white transition hover:text-amber-100"
                >
                  {socialLinks[1].handle}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="rounded-[1.6rem] border border-amber-200/12 bg-black/24 p-5 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-100/56">
                  Ubicacion
                </p>
                <div className="mt-3 flex items-center gap-2 text-lg font-semibold text-white">
                  <MapPin className="h-5 w-5 text-amber-200" />
                  <span>Logrono / La Rioja</span>
                </div>
              </div>
            </div>

            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noreferrer"
              className="relative mt-10 inline-flex items-center gap-3 rounded-full border border-amber-200/18 bg-amber-300 px-7 py-4 text-sm font-black uppercase tracking-[0.24em] text-[#130803] shadow-[0_0_35px_rgba(255,189,73,0.32)] transition hover:-translate-y-1 hover:bg-[#ffd27d]"
            >
              Hablar por Instagram
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </motion.div>
        </section>
      </main>
    </div>
  )
}

export default App
