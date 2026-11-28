import { useEffect, useMemo, useState } from 'react'
import { Lightbulb, MagnifyingGlass, Moon, ShoppingBag, Sun, X, Plus, Minus, Trash, Check, Lamp, Armchair } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type Finish = { key: string; color: string }
type Product = { id: string; type: 'floor' | 'table' | 'pendant' | 'desk' | 'arc' | 'wall'; price: number; finishes: Finish[]; inRoom: boolean }
type CartItem = { id: string; finish: string; qty: number }

const PRODUCTS: Product[] = [
  { id: 'floor', type: 'floor', price: 249, finishes: [{ key: 'finishBrass', color: '#b45309' }, { key: 'finishBlack', color: '#292524' }, { key: 'finishCream', color: '#e7dcc3' }], inRoom: true },
  { id: 'table', type: 'table', price: 129, finishes: [{ key: 'finishCream', color: '#e7dcc3' }, { key: 'finishSage', color: '#84a98c' }, { key: 'finishBlack', color: '#292524' }], inRoom: true },
  { id: 'pendant', type: 'pendant', price: 189, finishes: [{ key: 'finishBrass', color: '#b45309' }, { key: 'finishCopper', color: '#b45309' }, { key: 'finishBlack', color: '#292524' }], inRoom: true },
  { id: 'desk', type: 'desk', price: 89, finishes: [{ key: 'finishBlack', color: '#292524' }, { key: 'finishBrass', color: '#b45309' }, { key: 'finishCream', color: '#e7dcc3' }], inRoom: true },
  { id: 'arc', type: 'arc', price: 349, finishes: [{ key: 'finishBlack', color: '#292524' }, { key: 'finishWalnut', color: '#78350f' }, { key: 'finishBrass', color: '#b45309' }], inRoom: true },
  { id: 'wall', type: 'wall', price: 99, finishes: [{ key: 'finishBrass', color: '#b45309' }, { key: 'finishCream', color: '#e7dcc3' }, { key: 'finishBlack', color: '#292524' }], inRoom: true },
]

const FINISH_HEX: Record<string, string> = { finishBrass: '#c98a2e', finishBlack: '#292524', finishCream: '#e7dcc3', finishCopper: '#c87533', finishSage: '#84a98c', finishWalnut: '#78350f' }

function LampArt({ type, color, on, className }: { type: Product['type']; color: string; on: boolean; className?: string }) {
  const glow = on ? '#fbbf24' : '#d6d3d1'
  const shade = on ? '#fde68a' : '#e7e5e4'
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true">
      {on && <circle cx="60" cy="70" r="52" fill="#fbbf24" opacity="0.25" />}
      {type === 'floor' && (<g><rect x="52" y="70" width="16" height="72" rx="4" fill={color} /><ellipse cx="60" cy="146" rx="22" ry="6" fill={color} /><path d="M38 22 L82 22 L76 70 L44 70 Z" fill={shade} stroke={color} strokeWidth="2" /><circle cx="60" cy="46" r="10" fill={glow} /></g>)}
      {type === 'table' && (<g><rect x="54" y="96" width="12" height="34" rx="3" fill={color} /><ellipse cx="60" cy="134" rx="20" ry="6" fill={color} /><path d="M36 52 L84 52 L78 96 L42 96 Z" fill={shade} stroke={color} strokeWidth="2" /><circle cx="60" cy="74" r="9" fill={glow} /></g>)}
      {type === 'pendant' && (<g><line x1="60" y1="4" x2="60" y2="48" stroke={color} strokeWidth="4" /><circle cx="60" cy="76" r="26" fill={shade} stroke={color} strokeWidth="2" /><circle cx="60" cy="76" r="11" fill={glow} /></g>)}
      {type === 'desk' && (<g><ellipse cx="60" cy="140" rx="24" ry="6" fill={color} /><path d="M60 140 L60 84" stroke={color} strokeWidth="6" strokeLinecap="round" /><path d="M60 84 L92 62" stroke={color} strokeWidth="5" strokeLinecap="round" /><ellipse cx="98" cy="58" rx="16" ry="9" fill={shade} stroke={color} strokeWidth="2" transform="rotate(-18 98 58)" /><circle cx="98" cy="62" r="6" fill={glow} /></g>)}
      {type === 'arc' && (<g><ellipse cx="34" cy="146" rx="22" ry="6" fill={color} /><path d="M34 146 Q34 18 92 40" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" /><path d="M74 44 L110 44 L104 78 L80 78 Z" fill={shade} stroke={color} strokeWidth="2" /><circle cx="92" cy="62" r="8" fill={glow} /></g>)}
      {type === 'wall' && (<g><rect x="30" y="60" width="60" height="8" rx="4" fill={color} /><path d="M36 68 L84 68 L78 108 L42 108 Z" fill={shade} stroke={color} strokeWidth="2" /><circle cx="60" cy="88" r="9" fill={glow} /></g>)}
    </svg>
  )
}

function loadCart(): CartItem[] {
  try { const raw = localStorage.getItem('lumo-cart'); return raw ? JSON.parse(raw) as CartItem[] : [] } catch { return [] }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [isNight, setIsNight] = useState(false)
  const [lampsOn, setLampsOn] = useState<Record<string, boolean>>({})
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart')
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState<'all' | Product['type']>('all')
  const [detail, setDetail] = useState<Product | null>(null)
  const [detailFinish, setDetailFinish] = useState('')
  const [detailQty, setDetailQty] = useState(1)
  const [addedId, setAddedId] = useState('')
  const [badgeKey, setBadgeKey] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [orderNo, setOrderNo] = useState('')

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; try { localStorage.setItem('lumo-lang', lang) } catch { /* ignore */ } }, [lang])
  useEffect(() => { try { localStorage.setItem('lumo-cart', JSON.stringify(cart)) } catch { /* ignore */ } }, [cart])

  const lampsOnCount = Object.values(lampsOn).filter(Boolean).length
  const cartCount = cart.reduce((n, i) => n + i.qty, 0)
  const subtotal = cart.reduce((n, i) => n + (PRODUCTS.find(p => p.id === i.id)?.price ?? 0) * i.qty, 0)
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 12

  const toggleLamp = (id: string) => setLampsOn(prev => ({ ...prev, [id]: !prev[id] }))
  const toggleDayNight = () => {
    setIsNight(prev => {
      const next = !prev
      if (next && lampsOnCount === 0) setLampsOn({ floor: true, pendant: true, table: true })
      return next
    })
  }
  const addToCart = (p: Product, finishKey: string, qty = 1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id && i.finish === finishKey)
      if (ex) return prev.map(i => i === ex ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { id: p.id, finish: finishKey, qty }]
    })
    setAddedId(p.id); setBadgeKey(k => k + 1)
    window.setTimeout(() => setAddedId(''), 1400)
  }
  const filtered = useMemo(() => PRODUCTS.filter(p => {
    const name = t(`p${PRODUCTS.indexOf(p) + 1}Name`).toLowerCase()
    const q = search.trim().toLowerCase()
    return (cat === 'all' || p.type === cat) && (!q || name.includes(q) || p.type.includes(q))
  }), [search, cat, t])

  const placeOrder = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = t('errName')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t('errEmail')
    if (!form.address.trim()) e.address = t('errAddress')
    if (!form.city.trim()) e.city = t('errCity')
    setErrors(e)
    if (Object.keys(e).length === 0) { setOrderNo(`LUMO-${Math.floor(100000 + Math.random() * 900000)}`); setStep('done'); setCart([]) }
  }

  const wall = isNight ? '#1e293b' : '#f3e9d7'
  const floor = isNight ? '#334155' : '#e2c9a0'
  const skyDay = '#bae6fd', skyNight = '#0f172a'
  const nightOverlay = isNight ? Math.max(0, 0.58 - lampsOnCount * 0.09) : 0
  const cats: Array<'all' | Product['type']> = ['all', 'floor', 'table', 'pendant', 'desk', 'arc', 'wall']

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-amber-200/60 bg-[#faf6ef]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <a href="#room" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-900 text-amber-400"><Lightbulb size={22} weight="fill" /></span>
            <span className="font-display text-2xl font-bold tracking-wide">{t('brand')}</span>
            <span className="hidden text-xs font-semibold uppercase tracking-widest text-stone-500 sm:inline">{t('brandTag')}</span>
          </a>
          <nav className="mx-auto hidden items-center gap-5 text-sm font-semibold md:flex">
            <a href="#room" className="hover:text-amber-700">{t('navRoom')}</a>
            <a href="#shop" className="hover:text-amber-700">{t('navShop')}</a>
            <a href="#why" className="hover:text-amber-700">{t('navWhy')}</a>
          </nav>
          <div className="relative ms-auto">
            <MagnifyingGlass size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('searchLabel')}
              className="w-44 rounded-full border border-stone-300 bg-white py-2 ps-9 pe-3 text-sm outline-none focus:border-amber-500 sm:w-56" />
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="rounded-full border border-stone-300 bg-white px-3 py-2 text-sm font-bold hover:border-amber-500">
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button onClick={() => { setCartOpen(true); setStep('cart') }} className="relative flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-sm font-bold text-white hover:bg-stone-700" aria-label={t('cart')}>
            <ShoppingBag size={18} /> <span className="hidden sm:inline">{t('cart')}</span>
            {cartCount > 0 && <span key={badgeKey} className="badge-pop absolute -top-2 -end-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-extrabold text-stone-900">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* Hero + Room */}
      <section id="room" className="mx-auto max-w-6xl px-4 pt-10">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.25em] text-amber-700">{t('heroEyebrow')}</p>
        <h1 key={isNight ? 'n' : 'd'} className="fade-up mt-3 text-center font-display text-4xl font-semibold leading-tight sm:text-5xl">
          {isNight ? t('heroTitleNight') : t('heroTitleDay')}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">{isNight ? t('heroSubNight') : t('heroSubDay')}</p>

        {/* Light switch */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <button onClick={toggleDayNight} aria-label={t('switchLabel')} className="flex items-center gap-3 rounded-full border border-stone-300 bg-white p-1.5 shadow-sm">
            <span className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${!isNight ? 'bg-amber-400 text-stone-900' : 'text-stone-500'}`}><Sun size={18} weight="fill" />{t('switchDay')}</span>
            <span className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${isNight ? 'bg-indigo-900 text-amber-300' : 'text-stone-500'}`}><Moon size={18} weight="fill" />{t('switchNight')}</span>
          </button>
          <p className="text-xs font-semibold text-stone-500">{t('switchHint')} · {lampsOnCount} {t('lampsOn')}</p>
        </div>

        {/* The living room */}
        <div className="room-transition relative mx-auto mt-6 overflow-hidden rounded-[2rem] border border-stone-200 shadow-xl" style={{ background: wall }}>
          <svg viewBox="0 0 900 520" className="block w-full" role="img" aria-label={isNight ? t('roomNight') : t('roomDay')}>
            <defs>
              <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" /><stop offset="100%" stopColor="#fbbf24" stopOpacity="0" /></radialGradient>
            </defs>
            <rect x="0" y="0" width="900" height="380" fill={wall} />
            <rect x="0" y="380" width="900" height="140" fill={floor} />
            {/* Window */}
            <g>
              <rect x="60" y="50" width="230" height="200" rx="10" fill="#78350f" />
              <rect x="72" y="62" width="206" height="176" rx="6" fill={isNight ? skyNight : skyDay} />
              {!isNight && <g><circle cx="240" cy="105" r="26" fill="#fbbf24" /><circle cx="240" cy="105" r="38" fill="#fbbf24" opacity="0.3" /><ellipse cx="130" cy="120" rx="34" ry="10" fill="#fff" opacity="0.85" /><ellipse cx="200" cy="160" rx="28" ry="8" fill="#fff" opacity="0.7" /></g>}
              {isNight && <g><circle cx="235" cy="105" r="22" fill="#fef3c7" /><circle cx="228" cy="100" r="5" fill="#e7e5e4" opacity="0.6" /><circle cx="242" cy="112" r="4" fill="#e7e5e4" opacity="0.6" />
                {[[110, 90], [150, 80], [180, 130], [130, 170], [210, 190], [260, 80], [100, 130]].map(([x, y], i) => <circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.35}s` }} cx={x} cy={y} r="3" fill="#fff" />)}
              </g>}
              <line x1="175" y1="62" x2="175" y2="238" stroke="#78350f" strokeWidth="8" />
              <line x1="72" y1="150" x2="278" y2="150" stroke="#78350f" strokeWidth="8" />
              <rect x="60" y="250" width="230" height="14" rx="4" fill="#a16207" />
            </g>
            {/* Wall sconce */}
            <g onClick={() => toggleLamp('wall')} style={{ cursor: 'pointer' }}><title>{t('p6Name')}</title>
              <rect x="620" y="120" width="14" height="60" rx="4" fill="#b45309" />
              <path d="M600 130 L668 130 L660 168 L608 168 Z" fill={lampsOn.wall ? '#fde68a' : '#e7e5e4'} stroke="#b45309" strokeWidth="2" />
              {lampsOn.wall && <circle cx="634" cy="150" r="10" fill="#fbbf24" />}
            </g>
            {/* Rug */}
            <ellipse cx="450" cy="470" rx="300" ry="34" fill={isNight ? '#44403c' : '#d6a86c'} />
            <ellipse cx="450" cy="470" rx="230" ry="24" fill={isNight ? '#57534e' : '#e8c99a'} />
            {/* Sofa */}
            <g>
              <rect x="300" y="330" width="320" height="90" rx="18" fill={isNight ? '#57534e' : '#b45309'} />
              <rect x="300" y="300" width="320" height="60" rx="18" fill={isNight ? '#44403c' : '#92400e'} />
              <rect x="320" y="330" width="130" height="50" rx="12" fill={isNight ? '#78716c' : '#d97706'} />
              <rect x="470" y="330" width="130" height="50" rx="12" fill={isNight ? '#78716c' : '#d97706'} />
              <rect x="308" y="390" width="20" height="40" rx="8" fill={isNight ? '#292524' : '#78350f'} />
              <rect x="592" y="390" width="20" height="40" rx="8" fill={isNight ? '#292524' : '#78350f'} />
              <circle cx="360" cy="330" r="18" fill={isNight ? '#a8a29e' : '#fde68a'} />
              <circle cx="560" cy="330" r="18" fill={isNight ? '#84a98c' : '#84a98c'} />
            </g>
            {/* Arc lamp over sofa */}
            <g onClick={() => toggleLamp('arc')} style={{ cursor: 'pointer' }}><title>{t('p5Name')}</title>
              <ellipse cx="262" cy="440" rx="24" ry="7" fill="#292524" />
              <path d="M262 440 Q262 210 330 250" fill="none" stroke="#292524" strokeWidth="7" strokeLinecap="round" />
              <path d="M312 252 L352 252 L346 282 L318 282 Z" fill={lampsOn.arc ? '#fde68a' : '#e7e5e4'} stroke="#292524" strokeWidth="2" />
              {lampsOn.arc && <circle cx="332" cy="268" r="9" fill="#fbbf24" />}
            </g>
            {/* Side table + table lamp */}
            <g>
              <rect x="110" y="360" width="110" height="12" rx="4" fill="#78350f" />
              <rect x="122" y="372" width="10" height="66" fill="#78350f" /><rect x="198" y="372" width="10" height="66" fill="#78350f" />
              <g onClick={() => toggleLamp('table')} style={{ cursor: 'pointer' }}><title>{t('p2Name')}</title>
                <rect x="158" y="316" width="12" height="44" rx="3" fill="#84a98c" />
                <ellipse cx="164" cy="360" rx="18" ry="5" fill="#84a98c" />
                <path d="M138 276 L190 276 L184 316 L144 316 Z" fill={lampsOn.table ? '#fde68a' : '#e7e5e4'} stroke="#84a98c" strokeWidth="2" />
                {lampsOn.table && <circle cx="164" cy="296" r="9" fill="#fbbf24" />}
              </g>
            </g>
            {/* Coffee table + desk lamp */}
            <g>
              <rect x="380" y="420" width="180" height="12" rx="4" fill="#78350f" />
              <rect x="392" y="432" width="10" height="30" fill="#78350f" /><rect x="538" y="432" width="10" height="30" fill="#78350f" />
              <circle cx="430" cy="408" r="14" fill={isNight ? '#a8a29e' : '#fff'} opacity="0.9" />
              <g onClick={() => toggleLamp('desk')} style={{ cursor: 'pointer' }}><title>{t('p4Name')}</title>
                <ellipse cx="512" cy="420" rx="16" ry="4" fill="#292524" />
                <path d="M512 420 L512 388 M512 388 L536 372" stroke="#292524" strokeWidth="5" strokeLinecap="round" fill="none" />
                <ellipse cx="542" cy="368" rx="13" ry="7" fill={lampsOn.desk ? '#fde68a' : '#e7e5e4'} stroke="#292524" strokeWidth="2" transform="rotate(-18 542 368)" />
                {lampsOn.desk && <circle cx="542" cy="371" r="5" fill="#fbbf24" />}
              </g>
            </g>
            {/* Pendant */}
            <g onClick={() => toggleLamp('pendant')} style={{ cursor: 'pointer' }}><title>{t('p3Name')}</title>
              <line x1="450" y1="0" x2="450" y2="150" stroke="#292524" strokeWidth="4" />
              <circle cx="450" cy="180" r="28" fill={lampsOn.pendant ? '#fde68a' : '#e7e5e4'} stroke="#b45309" strokeWidth="2" />
              {lampsOn.pendant && <circle cx="450" cy="180" r="11" fill="#fbbf24" />}
            </g>
            {/* Floor lamp */}
            <g onClick={() => toggleLamp('floor')} style={{ cursor: 'pointer' }}><title>{t('p1Name')}</title>
              <rect x="738" y="230" width="14" height="210" rx="4" fill="#b45309" />
              <ellipse cx="745" cy="444" rx="26" ry="7" fill="#b45309" />
              <path d="M712 160 L778 160 L770 230 L720 230 Z" fill={lampsOn.floor ? '#fde68a' : '#e7e5e4'} stroke="#b45309" strokeWidth="2" />
              {lampsOn.floor && <circle cx="745" cy="195" r="11" fill="#fbbf24" />}
            </g>
            {/* Night overlay + glows on top */}
            <rect x="0" y="0" width="900" height="520" fill="#0f172a" opacity={nightOverlay} pointerEvents="none" style={{ transition: 'opacity 0.9s ease' }} />
            {isNight && (['floor', 'pendant', 'table', 'arc', 'desk', 'wall'] as const).map(id => lampsOn[id] ? (
              <circle key={id} className="glow-pulse" pointerEvents="none"
                cx={id === 'floor' ? 745 : id === 'pendant' ? 450 : id === 'table' ? 164 : id === 'arc' ? 332 : id === 'desk' ? 542 : 634}
                cy={id === 'floor' ? 195 : id === 'pendant' ? 180 : id === 'table' ? 296 : id === 'arc' ? 268 : id === 'desk' ? 368 : 150}
                r="80" fill="url(#glow)" />
            ) : null)}
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-white/80 px-4 py-3 text-sm backdrop-blur">
            <span className="font-semibold">{t('roomHint')}</span>
            <span className="flex flex-wrap gap-2">
              {PRODUCTS.map(p => (
                <button key={p.id} onClick={() => toggleLamp(p.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${lampsOn[p.id] ? 'bg-amber-400 text-stone-900' : 'bg-stone-200 text-stone-600'}`}>
                  {t(`p${PRODUCTS.indexOf(p) + 1}Name`)} · {lampsOn[p.id] ? t('onNow') : t('offNow')}
                </button>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="text-center font-display text-3xl font-semibold">{t('shopTitle')}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-stone-600">{t('shopSub')}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-bold ${cat === c ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 ring-1 ring-stone-300'}`}>
              {c === 'all' ? t('all') : t(`cat${c[0].toUpperCase()}${c.slice(1)}` as never)}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-10 text-center shadow-sm">
            <p className="font-semibold">{t('noResults')}</p>
            <button onClick={() => { setSearch(''); setCat('all') }} className="mt-4 rounded-full bg-stone-900 px-5 py-2 text-sm font-bold text-white">{t('clearSearch')}</button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(p => {
              const idx = PRODUCTS.indexOf(p) + 1
              const finish = p.finishes[0]
              return (
                <article key={p.id} className="fade-up overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200">
                  <button onClick={() => { setDetail(p); setDetailFinish(p.finishes[0].key); setDetailQty(1) }} className="block w-full bg-gradient-to-b from-amber-50 to-stone-100 pt-6 text-center" aria-label={t(`p${idx}Name`)}>
                    <LampArt type={p.type} color={FINISH_HEX[finish.key]} on={!!lampsOn[p.id]} className="mx-auto h-40 w-auto" />
                    <span className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{t('inRoom')} · {lampsOn[p.id] ? t('onNow') : t('offNow')}</span>
                  </button>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold">{t(`p${idx}Name`)}</h3>
                      <span className="font-display text-xl font-bold text-amber-700">${p.price}</span>
                    </div>
                    <p className="mt-1 text-sm text-stone-600">{t(`p${idx}Desc`)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-stone-500">{t('finish')}:</span>
                      {p.finishes.map(f => <span key={f.key} title={t(f.key)} className="h-5 w-5 rounded-full ring-2 ring-white" style={{ background: FINISH_HEX[f.key] }} />)}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button onClick={() => addToCart(p, p.finishes[0].key)} className="flex-1 rounded-full bg-stone-900 py-2.5 text-sm font-bold text-white hover:bg-stone-700">
                        {addedId === p.id ? `✓ ${t('added')}` : t('addToCart')}
                      </button>
                      <button onClick={() => { setDetail(p); setDetailFinish(p.finishes[0].key); setDetailQty(1) }} className="rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-stone-300 hover:ring-amber-500">{t('details')}</button>
                      <button onClick={() => toggleLamp(p.id)} className="rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-amber-400 text-amber-800 hover:bg-amber-50">{lampsOn[p.id] ? t('turnOff') : t('turnOn')}</button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center font-display text-3xl font-semibold">{t('whyTitle')}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map(n => (
            <div key={n} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">{n === 1 ? <Sun size={22} weight="fill" /> : n === 2 ? <Lightbulb size={22} weight="fill" /> : <Armchair size={22} />}</span>
              <h3 className="mt-4 font-display text-xl font-semibold">{t(`why${n}Title`)}</h3>
              <p className="mt-1 text-sm text-stone-600">{t(`why${n}Text`)}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm font-semibold text-stone-500">{t('freeOver')} · 2700K · LED</p>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-900 py-10 text-stone-300">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="font-display text-2xl font-bold text-white">{t('brand')} <Lamp size={20} className="inline text-amber-400" /></p>
          <p className="mx-auto mt-3 max-w-2xl text-sm">{t('footerSource')}</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm">{t('footerNote')}</p>
          <p className="mt-2 text-xs text-stone-500">{t('footerRights')}</p>
        </div>
      </footer>

      {/* Detail modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setDetail(null)}>
          <div className="fade-up w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <h3 className="font-display text-2xl font-semibold">{t(`p${PRODUCTS.indexOf(detail) + 1}Name`)}</h3>
              <button onClick={() => setDetail(null)} aria-label={t('close')} className="rounded-full p-2 hover:bg-stone-100"><X size={18} /></button>
            </div>
            <div className="mt-4 flex justify-center rounded-2xl bg-gradient-to-b from-amber-50 to-stone-100 py-4">
              <LampArt type={detail.type} color={FINISH_HEX[detailFinish] || '#b45309'} on={!!lampsOn[detail.id]} className="h-44 w-auto" />
            </div>
            <p className="mt-4 text-sm text-stone-600">{t(`p${PRODUCTS.indexOf(detail) + 1}Desc`)}</p>
            <p className="mt-3 font-display text-2xl font-bold text-amber-700">${detail.price}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-stone-500">{t('finish')}</p>
            <div className="mt-2 flex gap-2">
              {detail.finishes.map(f => (
                <button key={f.key} onClick={() => setDetailFinish(f.key)} className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ring-2 ${detailFinish === f.key ? 'ring-amber-500 bg-amber-50' : 'ring-stone-200'}`}>
                  <span className="h-5 w-5 rounded-full" style={{ background: FINISH_HEX[f.key] }} />{t(f.key)}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm font-bold">{t('qty')}:</span>
              <button onClick={() => setDetailQty(q => Math.max(1, q - 1))} aria-label="minus" className="rounded-full p-2 ring-1 ring-stone-300"><Minus size={16} /></button>
              <span className="w-6 text-center font-bold">{detailQty}</span>
              <button onClick={() => setDetailQty(q => Math.min(9, q + 1))} aria-label="plus" className="rounded-full p-2 ring-1 ring-stone-300"><Plus size={16} /></button>
              <button onClick={() => toggleLamp(detail.id)} className="ms-auto rounded-full px-4 py-2 text-sm font-bold ring-1 ring-amber-400 text-amber-800">{lampsOn[detail.id] ? t('turnOff') : t('turnOn')}</button>
            </div>
            <button onClick={() => { addToCart(detail, detailFinish, detailQty); setDetail(null); setCartOpen(true); setStep('cart') }} className="mt-5 w-full rounded-full bg-stone-900 py-3 text-sm font-bold text-white hover:bg-stone-700">
              {t('addToCart')} — ${detail.price * detailQty}
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setCartOpen(false)}>
          <aside className="drawer-slide absolute end-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-5">
              <h3 className="font-display text-2xl font-semibold">{step === 'done' ? t('orderDone') : step === 'checkout' ? t('checkoutTitle') : t('cartTitle')}</h3>
              <button onClick={() => setCartOpen(false)} aria-label={t('close')} className="rounded-full p-2 hover:bg-stone-100"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {step === 'done' ? (
                <div className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700"><Check size={30} /></span>
                  <p className="mt-4 font-bold">{t('orderNumber')}: {orderNo}</p>
                  <p className="mt-2 text-sm text-stone-600">{t('orderThanks')}</p>
                  <button onClick={() => { setCartOpen(false); setStep('cart') }} className="mt-6 w-full rounded-full bg-stone-900 py-3 text-sm font-bold text-white">{t('continueShopping')}</button>
                </div>
              ) : step === 'checkout' ? (
                <div className="space-y-4">
                  <p className="text-sm text-stone-500">{t('checkoutNote')}</p>
                  {([['name', t('name')], ['email', t('email')], ['address', t('address')], ['city', t('city')]] as const).map(([k, label]) => (
                    <label key={k} className="block">
                      <span className="text-sm font-bold">{label}</span>
                      <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-amber-500" />
                      {errors[k] && <span className="text-xs font-semibold text-red-600">{errors[k]}</span>}
                    </label>
                  ))}
                  <div className="rounded-2xl bg-amber-50 p-4 text-sm font-semibold">
                    <div className="flex justify-between"><span>{t('total')}</span><span>${subtotal + shipping}</span></div>
                  </div>
                  <button onClick={placeOrder} className="w-full rounded-full bg-stone-900 py-3 text-sm font-bold text-white">{t('placeOrder')}</button>
                  <button onClick={() => setStep('cart')} className="w-full rounded-full py-2 text-sm font-bold text-stone-600">{t('backToCart')}</button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center">
                  <ShoppingBag size={40} className="mx-auto text-stone-300" />
                  <p className="mt-4 font-semibold">{t('cartEmpty')}</p>
                  <button onClick={() => { setCartOpen(false); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-5 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-bold text-white">{t('cartBrowse')}</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => {
                    const p = PRODUCTS.find(x => x.id === item.id)!
                    const idx = PRODUCTS.indexOf(p) + 1
                    return (
                      <div key={`${item.id}-${item.finish}`} className="flex gap-3 rounded-2xl bg-stone-50 p-3 ring-1 ring-stone-200">
                        <LampArt type={p.type} color={FINISH_HEX[item.finish]} on={!!lampsOn[p.id]} className="h-20 w-16 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="font-bold">{t(`p${idx}Name`)}</p>
                          <p className="text-xs text-stone-500">{t('finish')}: {t(item.finish)} · ${p.price}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button onClick={() => setCart(prev => prev.map(i => i === item ? { ...i, qty: Math.max(1, i.qty - 1) } : i))} aria-label="minus" className="rounded-full bg-white p-1.5 ring-1 ring-stone-300"><Minus size={14} /></button>
                            <span className="font-bold">{item.qty}</span>
                            <button onClick={() => setCart(prev => prev.map(i => i === item ? { ...i, qty: Math.min(9, i.qty + 1) } : i))} aria-label="plus" className="rounded-full bg-white p-1.5 ring-1 ring-stone-300"><Plus size={14} /></button>
                            <button onClick={() => setCart(prev => prev.filter(i => i !== item))} aria-label={t('remove')} className="ms-auto rounded-full p-2 text-red-600 hover:bg-red-50"><Trash size={16} /></button>
                          </div>
                        </div>
                        <span className="font-bold">${p.price * item.qty}</span>
                      </div>
                    )
                  })}
                  <div className="space-y-1 border-t pt-4 text-sm font-semibold">
                    <div className="flex justify-between"><span>{t('subtotal')}</span><span>${subtotal}</span></div>
                    <div className="flex justify-between"><span>{t('shipping')}</span><span>{shipping === 0 ? t('free') : `$${shipping}`}</span></div>
                    <div className="flex justify-between text-base font-extrabold"><span>{t('total')}</span><span>${subtotal + shipping}</span></div>
                    {subtotal < 200 && <p className="text-xs font-normal text-stone-500">{t('freeOver')} — ${200 - subtotal} {lang === 'ar' ? 'متبقية' : 'to go'}</p>}
                  </div>
                  <button onClick={() => setStep('checkout')} className="w-full rounded-full bg-stone-900 py-3 text-sm font-bold text-white">{t('checkout')} — ${subtotal + shipping}</button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
