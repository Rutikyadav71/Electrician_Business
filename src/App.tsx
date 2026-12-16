import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Zap, Phone, Menu, X, Cable, Plug, Fan, Lightbulb, Search, ShieldCheck, Wrench, Bell, House, GraduationCap, IndianRupee, CalendarCheck, MapPin, Clock, Star, ExternalLink, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { FaWhatsapp, FaGoogle } from 'react-icons/fa6'
import { business as b, enquiryMessage } from './config/business'
import { google } from './config/google'
import { t, useLang, setLang } from './i18n'

const icons: Record<string, typeof Zap> = { cable: Cable, plug: Plug, fan: Fan, bulb: Lightbulb, search: Search, shield: ShieldCheck, wrench: Wrench, bell: Bell, home: House }
const valid = (n: string) => /^[6-9]\d{9}$/.test(n)
const tel = valid(b.phone) ? `tel:+91${b.phone}` : ''
const wa = (msg: string) => valid(b.whatsapp) ? `https://wa.me/91${b.whatsapp}?text=${encodeURIComponent(msg)}` : ''
const hello = () => wa(enquiryMessage())
const nav = [['home','Home'],['services','Services'],['about','About'],['areas','Service Areas'],['contact','Contact']]
const btn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-bold transition hover:-translate-y-0.5'

const Call = ({ className = '' }) => tel ? <a href={tel} className={`${btn} bg-volt text-navy ${className}`}><Phone size={20} />{t("Call Now")}</a> : null
const Wa = ({ className = '', label = 'WhatsApp Enquiry' }) => hello() ? <a href={hello()} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-700 text-white ${className}`}><FaWhatsapp size={20} />{t(label)}</a> : null
const Logo = ({ big = false }) => <a href="#home" aria-label={`${b.name} home`} className="flex items-center gap-3 font-bold leading-tight"><img src="/images/logo.webp" alt={t("")} width="328" height="360" className={big ? 'h-24 w-auto' : 'h-14 w-auto md:h-16'} /><span className={big ? '' : 'hidden sm:block'}>{b.name}</span></a>

function Reveal({ children, className = '', variant }: { children: ReactNode; className?: string; variant?: 'wipe' | 'title' | 'stars' }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, set] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return set(true)
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); o.disconnect() } }, { rootMargin: '60px' })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} data-on={on || undefined} className={`${variant ?? `transition duration-500 motion-reduce:transition-none ${on ? '' : 'translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'}`} ${className}`}>{children}</div>
}

const Section = ({ id, title, intro, tone = 'bg-white pat-grid', children }: { id: string; title: string; intro?: string; tone?: string; children: ReactNode }) =>
  <section id={id} className={`${tone} px-4 py-14 md:py-20`}><div className="mx-auto max-w-6xl">
    <Reveal variant="title"><h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2></Reveal>
    {intro && <p className="mt-3 max-w-2xl">{intro}</p>}
    <div className="mt-8">{children}</div>
  </div></section>

function ServiceSelect() {
  const ref = useRef<HTMLDetailsElement>(null)
  const [picked, setPicked] = useState<string[]>([])
  useEffect(() => {
    const close = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) ref.current?.removeAttribute('open') }
    document.addEventListener('click', close); document.addEventListener('keydown', close)
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', close) }
  }, [])
  return <div className="sm:col-span-2"><span className="font-semibold">{t("Services required (select one or more)")}</span>
    <details ref={ref} className="mt-1 rounded-lg border border-slate-400">
      <summary className="cursor-pointer p-3">{picked.length ? picked.join(', ') : t('Choose services')}</summary>
      <fieldset className="max-h-64 overflow-y-auto border-t border-slate-200 p-1"><legend className="sr-only">{t("Services")}</legend>
        {[...b.services.map(s => s.title), 'Other'].map(x => { const v = t(x); return <label key={x} className="flex min-h-11 cursor-pointer items-center gap-3 rounded px-2 hover:bg-slate-100"><input type="checkbox" name="service" value={v} className="size-5 accent-navy" onChange={e => { const on = e.target.checked; setPicked(p => on ? [...p, v] : p.filter(y => y !== v)) }} />{v}</label> })}
      </fieldset>
    </details>
  </div>
}

function Enquiry() {
  const [error, setError] = useState('')
  const [link, setLink] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const f = Object.fromEntries(data) as Record<string, string>
    f.service = data.getAll('service').join(', ')
    setLink('')
    if (['name','phone','locality','service','problem'].some(k => !f[k]?.trim())) return setError('Please fill in name, phone, locality, problem and pick at least one service.')
    if (!valid(f.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) return setError('Enter a valid 10-digit mobile number.')
    setError('')
    const url = wa(enquiryMessage(f))
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }
  const field = 'mt-1 w-full rounded-lg border border-slate-400 bg-white p-3 font-normal'
  return <form onSubmit={submit} noValidate className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
    {[['name','Your name','text','name'],['phone','Phone number','tel','tel'],['locality','Locality','text','address-level3']].map(([n,l,ty,a]) =>
      <label key={n} className="font-semibold">{t(l)}<input name={n} type={ty} autoComplete={a} required className={field} /></label>)}
    <label className="font-semibold">{t("Property type")}<select name="property" defaultValue="" className={field}><option value="">{t("Select (optional)")}</option><option>{t("House")}</option><option>{t("Shop")}</option><option>{t("Office")}</option></select></label>
    <label className="font-semibold sm:col-span-2">{t("Preferred date and time (optional)")}<input name="when" placeholder={t("e.g. Tomorrow, 10 AM")} className={field} /></label>
    <ServiceSelect />
    <label className="font-semibold sm:col-span-2">{t("Describe the problem")}<textarea name="problem" rows={3} required maxLength={500} className={field} /></label>
    {error && <p role="alert" className="font-semibold text-red-700 sm:col-span-2">{t(error)}</p>}
    <button className={`${btn} bg-green-700 text-white sm:col-span-2`}><FaWhatsapp size={20} />{t("Send on WhatsApp")}</button>
    <p className="text-sm sm:col-span-2">{t("This opens WhatsApp with your message ready. Press send there. This website does not store your details.")}</p>
    {link && <a href={link} target="_blank" rel="noopener noreferrer" className="underline sm:col-span-2">{t("WhatsApp did not open? Tap here.")}</a>}
  </form>
}

const Photo = ({ src, alt }: { src: string; alt: string }) => src ? <figure><img src={src} alt={alt} loading="lazy" onError={e => e.currentTarget.parentElement!.hidden = true} className="aspect-video w-full rounded-xl object-cover" /></figure> : null

const why = [[GraduationCap,'ITI Wireman trained'],[ShieldCheck,'Safety-focused workmanship'],[House,'Local doorstep service'],[IndianRupee,'Transparent pricing'],[CalendarCheck,'Convenient appointment scheduling'],[FaWhatsapp,'Direct customer communication']] as const
const steps = ['Contact us by phone or WhatsApp.','Describe your electrical problem.','Confirm availability and estimated charges.','Schedule your service visit.']
const faqs = [
  ['Which areas do you serve?', 'We currently serve {areas}. Contact us to check availability for your location.'],
  ['How can I book an electrician?', 'Call, send a WhatsApp message or use the enquiry form. We will confirm a visit time with you.'],
  ['What are your visiting charges?', 'Charges depend on the job and location. Ask for the visiting charge and an estimate before booking.'],
  ['Do you provide doorstep services?', 'Yes, for homes, shops and offices within our service areas.'],
  ['What are your working hours?', '{hours}.'],
  ['Can I request same-day service?', 'You can ask. It depends on availability that day and is not guaranteed.'],
]

const hm = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` }

function OpenNow() {
  const [open, setOpen] = useState<boolean | null>(null)
  useEffect(() => {
    const check = () => {
      const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
      const now = Number(p.find(x => x.type === 'hour')!.value) * 60 + Number(p.find(x => x.type === 'minute')!.value)
      const [oh, om] = b.hours.opens.split(':').map(Number), [ch, cm] = b.hours.closes.split(':').map(Number)
      setOpen(now >= oh * 60 + om && now < ch * 60 + cm)
    }
    check()
    const t = setInterval(check, 60000)
    return () => clearInterval(t)
  }, [])
  if (open === null) return null
  return <p className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${open ? 'bg-green-100 text-green-900' : 'bg-slate-200 text-slate-800'}`}><span className={`size-2.5 rounded-full ${open ? 'dot bg-green-600' : 'bg-slate-500'}`} />{open ? t('Open now · until {time}', { time: t(hm(b.hours.closes)) }) : t('Closed now · opens {time}', { time: t(hm(b.hours.opens)) })}</p>
}

function ReviewCarousel() {
  const list = google.reviews
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n: number) => { const el = ref.current; if (el) el.scrollTo({ left: ((n + list.length) % list.length) * el.clientWidth, behavior: 'smooth' }) }
  useEffect(() => {
    if (paused || list.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => go(i + 1), 5000)
    return () => clearTimeout(t)
  }, [i, paused, list.length])
  if (!list.length) return null
  const arrow = 'grid size-11 place-items-center rounded-full border-2 border-navy transition hover:bg-volt'
  return <Reveal variant="wipe"><div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)} className="rounded-2xl bg-white p-3 shadow-md ring-1 ring-slate-200">
    <div ref={ref} onScroll={e => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} role="region" aria-roledescription={t("carousel")} aria-label={t("Customer reviews")} tabIndex={0} className="no-bar flex snap-x snap-mandatory overflow-x-auto">
      {list.map((rv, k) => <figure key={rv.name + rv.text} role="group" aria-label={t('Review {k} of {n}', { k: k + 1, n: list.length })} data-active={k === i || undefined} className="rev min-w-full snap-center">
        <div className="flex h-full flex-col rounded-xl bg-slate-50 p-5"><Quote className="text-volt" size={32} /><blockquote className="mt-2 line-clamp-6 text-lg">{rv.text}</blockquote><figcaption className="mt-auto flex items-center gap-2 pt-4 font-semibold"><FaGoogle />{rv.name}</figcaption></div>
      </figure>)}
    </div>
    {list.length > 1 && <div className="mt-3 flex items-center justify-between gap-3">
      <button onClick={() => go(i - 1)} aria-label={t("Previous review")} className={arrow}><ChevronLeft /></button>
      <div className="flex flex-1 flex-col items-center gap-2">
        <div className="flex gap-2">{list.map((rv, k) => <button key={rv.name + k} onClick={() => go(k)} aria-label={t('Show review {k}', { k: k + 1 })} className={`h-2.5 rounded-full transition-all ${k === i ? 'w-7 bg-navy' : 'w-2.5 bg-slate-300'}`} />)}</div>
        <div className="h-1 w-full max-w-40 overflow-hidden rounded bg-slate-200">{!paused && <span key={i} className="bar block h-full bg-volt" />}</div>
      </div>
      <button onClick={() => go(i + 1)} aria-label={t("Next review")} className={arrow}><ChevronRight /></button>
    </div>}
  </div></Reveal>
}

function GoogleSection() {
  const r = google.rating
  const link = `${btn} gap-2 border-2 border-navy bg-white text-navy`
  return <Section id="reviews" title={t("Find us on Google")} intro={t("See our rating, read what customers say and check our service area on the map.")}>
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-5">
        <OpenNow />
        {r && <Reveal variant="wipe"><div className="rounded-2xl bg-navy p-6 text-white shadow-lg">
          <p className="flex items-center gap-2 font-semibold text-slate-200"><FaGoogle />{t("Google rating")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="glow text-6xl font-extrabold">{r.score.toFixed(1)}</span>
            <div>
              <Reveal variant="stars" className="flex gap-1" >{[0, 1, 2, 3, 4].map(i => <Star key={i} size={28} className="text-volt" fill={i < Math.round(r.score) ? 'currentColor' : 'none'} style={{ animationDelay: `${i * 120}ms` }} />)}</Reveal>
              <p className="mt-1 text-slate-200">{t(r.count === 1 ? 'Based on 1 Google review' : 'Based on {n} Google reviews', { n: r.count })}</p>
            </div>
          </div>
        </div></Reveal>}
        <ReviewCarousel />
        <div className="flex flex-col gap-3 sm:flex-row">
          {google.profileUrl && <a href={google.profileUrl} target="_blank" rel="noopener noreferrer" className={link}><FaGoogle />{t("See us on Google")}<ExternalLink size={16} /></a>}
          {google.reviewUrl && <a href={google.reviewUrl} target="_blank" rel="noopener noreferrer" className={`${btn} gap-2 bg-volt text-navy`}><Star size={18} />{t("Write a review")}</a>}
        </div>
      </div>
      <Reveal variant="wipe" className="lg:sticky lg:top-28 lg:self-start"><div className="flex h-96 flex-col overflow-hidden rounded-2xl border-4 border-navy bg-navy shadow-lg lg:h-[34rem]">
        <div className="relative min-h-0 flex-1 bg-slate-200"><iframe title={t('Map of {area}', { area: t(b.areas[0]) })} src={google.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full" /></div>
        <p className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white md:text-base"><span className="ping relative grid size-8 shrink-0 place-items-center rounded-full bg-volt text-navy"><MapPin size={16} /></span>{t("Service area:")} {t(b.areas[0])}</p>
      </div></Reveal>
    </div>
  </Section>
}

function FlipCard() {
  const [on, setOn] = useState(false)
  return <button type="button" onClick={() => setOn(!on)} data-flipped={on || undefined} aria-label={t("Flip the card to see the RY Electrician logo")} className="flip rise-late mx-auto block aspect-[3/4] w-full max-w-sm cursor-pointer">
    <span className="inner block size-full">
      <span className="face front block overflow-hidden rounded-2xl border-4 border-volt shadow-[0_0_40px_rgba(250,204,21,.25)]">
        <img src={b.heroImage} alt={t("Electrician fitting circuit breakers in a distribution panel")} width="864" height="1152" className="size-full object-cover" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold whitespace-nowrap text-volt">{t("Hover or tap to flip")}</span>
      </span>
      <span className="face back pat-circuit grid place-items-center rounded-2xl border-4 border-volt bg-navy p-6">
        <img src="/images/logo.webp" alt={`${b.name} logo`} width="328" height="360" className="logo-glow max-h-full w-full object-contain" />
      </span>
    </span>
  </button>
}

function LangSwitch() {
  const cur = useLang()
  return <div role="group" aria-label={t('Language')} className="flex rounded-lg border border-white/30 p-0.5 text-sm font-bold">{([['en', 'EN', 'English'], ['hi', 'हिं', 'हिन्दी'], ['mr', 'मरा', 'मराठी']] as const).map(([c, short, full]) => <button key={c} lang={c} onClick={() => setLang(c)} aria-pressed={cur === c} aria-label={full} className={`min-h-10 min-w-10 rounded-md px-2 transition ${cur === c ? 'bg-volt text-navy' : 'text-white hover:bg-white/10'}`}>{short}</button>)}</div>
}

export default function App() {
  const lang = useLang()
  useEffect(() => { document.title = t('Electrician in Pune | {name}', { name: b.name }) }, [lang])
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) closeRef.current?.focus()
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [open])
  const links = nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 hover:text-volt">{t(l)}</a>)
  return <>
    <header className="sticky top-0 z-20 bg-navy px-4 text-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3">
        <Logo />
        <nav aria-label={t("Main")} className="hidden gap-6 lg:flex">{links}</nav>
        <LangSwitch />
        <Call className="hidden! lg:inline-flex!" />
        <button className="grid size-12 place-items-center rounded-lg lg:hidden" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="drawer" aria-label={t("Open menu")}><Menu /></button>
      </div>
    </header>
    <div aria-hidden onClick={() => setOpen(false)} className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
    <aside id="drawer" role="dialog" aria-modal="true" aria-label={t("Menu")} className={`pat-circuit fixed top-0 right-0 z-50 flex h-dvh w-[84%] max-w-xs flex-col bg-navy p-5 text-white shadow-2xl transition-[transform,visibility] duration-300 lg:hidden ${open ? 'visible translate-x-0' : 'invisible translate-x-full'}`}>
      <div className="flex items-center justify-between"><img src="/images/logo.webp" alt={t("")} width="328" height="360" className="h-16 w-auto" /><button ref={closeRef} onClick={() => setOpen(false)} aria-label={t("Close menu")} className="grid size-12 place-items-center rounded-lg border border-white/25"><X /></button></div>
      <nav aria-label={t("Mobile")} className="mt-6 flex flex-col">{nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-lg font-semibold hover:text-volt">{t(l)}</a>)}</nav>
      <div className="mt-auto flex flex-col gap-3 pt-6"><Call /><Wa /></div>
    </aside>
    <main>
      <section id="home" className="pat-circuit drift relative overflow-hidden bg-navy px-4 py-14 text-white md:py-24"><Fan aria-hidden strokeWidth={1} className="spin pointer-events-none absolute -top-20 -right-20 size-96 text-volt opacity-[.08]" /><div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[3fr_2fr]">
        <div className="hero">
          <h1 className="neon text-4xl font-extrabold md:text-6xl">{t("Reliable")} <span className="glow">{t("Electrician")}</span> {t("Services in Pune")}</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-200">{t("Professional electrical installation, repair and maintenance services for your home, shop and office.")}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row"><Call /><Wa /></div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">{['ITI Wireman qualified','Local doorstep service','Transparent pricing approach'].map(x => <li key={x} className="flex items-center gap-2"><ShieldCheck size={18} className="text-volt" />{t(x)}</li>)}</ul>
        </div>
        <FlipCard />
      </div></section>
      <div className="overflow-hidden bg-volt py-3 font-bold text-navy"><div className="marquee flex w-max">
        {[0, 1].map(n => <ul key={n} aria-hidden={n === 1} className="flex">{b.services.map(sv => <li key={sv.title} className="flex items-center gap-2 px-5 whitespace-nowrap"><Zap size={16} fill="currentColor" />{t(sv.title)}</li>)}</ul>)}
      </div></div>
      <Section id="services" title={t("Electrical services")} tone="bg-slate-100 pat-bolts" intro={t("Tap a service to send an enquiry on WhatsApp. We will confirm whether we can take it up.")}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{b.services.map((s, i) => <li key={s.title}><Reveal variant="wipe" className={`h-full delay-${i % 3}`}><div className="h-full">
          <article className="svc group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <h3 className="sr-only">{t(s.title)}</h3>
            <div className="overflow-hidden"><img key={lang + s.icon} src={`/images/services/${s.icon}${lang === 'en' ? '' : '.' + lang}.webp`} onError={e => { const im = e.currentTarget; if (lang !== 'en' && !im.dataset.fb) { im.dataset.fb = '1'; im.src = `/images/services/${s.icon}.webp` } }} alt={`${t(s.title)}. ${t(s.text)}`} width="1200" height="800" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none" /></div>
            {hello() && <a href={wa(enquiryMessage({ service: t(s.title) }))} target="_blank" rel="noopener noreferrer" aria-label={t('Enquire about {s} on WhatsApp', { s: t(s.title) })} className="mt-auto flex items-center justify-between gap-2 border-t-4 border-volt bg-navy px-4 py-3 font-semibold text-white"><span className="flex items-center gap-2"><FaWhatsapp size={22} className="text-green-400" />{t("Enquire on WhatsApp")}</span><span aria-hidden className="transition group-hover:translate-x-1">→</span></a>}
          </article></div></Reveal></li>)}</ul>
      </Section>
      <Section id="about" title={t("Meet Your Local Electrician")}>
        <div className="grid items-center gap-8 md:grid-cols-2"><p className="border-l-4 border-volt pl-5 text-lg">{t("My name is Rutik Yadav, and I have completed ITI training in the Wireman trade. I provide local electrical installation, repair and maintenance services in Pune, with a focus on safety, quality workmanship and customer satisfaction. My goal is to provide convenient and dependable electrical solutions at reasonable prices.")}</p>
        {b.boardImage && <figure className="group overflow-hidden rounded-2xl shadow-lg ring-4 ring-volt"><img src={b.boardImage} loading="lazy" width="1344" height="756" alt={t("Electrician working on a distribution panel, a ceiling fan, a ceiling light and a wall socket")} className="h-auto w-full transition duration-700 group-hover:scale-105 motion-reduce:transform-none" /></figure>}
        </div>
      </Section>
      <Section id="why" title={t("Why choose us")} tone="bg-slate-100 pat-bolts">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{why.map(([I, x]) => <li key={x}><Reveal className="flex h-full items-center gap-4 rounded-xl bg-white p-5 font-semibold"><span className="rounded-full bg-volt p-3"><I /></span>{t(x)}</Reveal></li>)}</ul>
      </Section>
      <Section id="safety" title={t("When to call an electrician")} intro={t("Do not ignore these warning signs. If it is safe to do so, switch off the main supply and keep away from wet or damaged fittings.")}>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <ul className="space-y-3">{['An MCB trips or a fuse blows again and again','Switches or sockets feel hot, buzz or turn brown','You notice a burning smell or sparks','Lights flicker or dim without reason','You feel a mild shock from a tap or appliance'].map(x => <li key={x} className="flex gap-3 rounded-lg border-l-4 border-volt bg-slate-100 p-3">{t(x)}</li>)}</ul>
          <Photo src={b.safetyImage} alt={t("Electrician working on a circuit breaker panel")} />
        </div>
        <p className="mt-6 font-semibold">{t("In case of fire or an electric shock injury, call 112 first.")}</p>
      </Section>
      <Section id="areas" title={t("Service areas")} intro={t("Providing doorstep electrician services across selected areas of Pune. Contact us to confirm availability in your location.")}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{b.areas.map(a => <li key={a} className="flex gap-2 rounded-xl border-2 border-navy p-4 font-bold"><MapPin />{t(a)}</li>)}</ul>
      </Section>
      <Section id="how" title={t("How it works")} tone="bg-slate-100 pat-bolts">
        <ol className="grid gap-4 md:grid-cols-4">{steps.map((s, i) => <li key={s} className="rounded-xl bg-white p-5"><span className="mb-3 grid size-10 place-items-center rounded-full bg-navy font-bold text-volt">{i + 1}</span>{t(s)}</li>)}</ol>
      </Section>
      <GoogleSection />
      <Section id="contact" title={t("Contact")}>
        <div className="grid gap-8 md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col items-start gap-4">
            {tel && <a href={tel} className="flex gap-2 text-2xl font-extrabold"><Phone />{b.phone}</a>}
            <p className="flex gap-2"><Clock />{t(b.hours.label)}</p>
            <p className="flex gap-2"><MapPin />{t(b.city)}, {t(b.region)}</p>
            <Wa />
          </div>
          {hello() && <Enquiry />}
        </div>
      </Section>
      <Section id="faq" title={t("Frequently asked questions")} tone="bg-slate-100 pat-bolts">
        <div className="max-w-3xl space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-lg bg-white p-4"><summary className="cursor-pointer font-bold">{t(q)}</summary><p className="mt-2">{t(a, { areas: b.areas.map(x => t(x)).join(', '), hours: t(b.hours.label) })}</p></details>)}</div>
      </Section>
    </main>
    <footer className="pat-circuit bg-navy px-4 pt-12 pb-28 text-slate-200 md:pb-24"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
      <div><Logo big /><p className="mt-3">{t(b.hours.label)}<br />{b.areas.map(x => t(x)).join(', ')}</p></div>
      <nav aria-label={t("Footer")} className="flex flex-col">{links}</nav>
      <div className="flex flex-col gap-2">{tel && <a href={tel}>{t("Phone:")} {b.phone}</a>}{hello() && <a href={hello()}>{t("WhatsApp:")} {b.whatsapp}</a>}{(google.profileUrl || b.googleUrl) && <a href={google.profileUrl || b.googleUrl} target="_blank" rel="noopener noreferrer">{t("Google Business Profile")}</a>}</div>
    </div><p className="mx-auto mt-8 max-w-6xl text-sm">© {new Date().getFullYear()} {b.name}</p></footer>
    {hello() && <a href={hello()} target="_blank" rel="noopener noreferrer" aria-label={t("Chat on WhatsApp")} className="fixed right-5 bottom-5 z-30 hidden rounded-full bg-green-700 p-4 text-white shadow-lg md:block"><FaWhatsapp /></a>}
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-slate-200 bg-white p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] md:hidden"><Call className="flex-1" /><Wa className="flex-1" label="WhatsApp" /></div>
  </>
}
