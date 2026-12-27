import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  CheckIcon,
  DevicePhoneMobileIcon,
  LanguageIcon,
  PlusIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/solid'
import type { RequestQuoteProduct } from './RequestQuoteModal'

const RequestQuoteModal = lazy(() => import('./RequestQuoteModal'))

// --- Inventory Data ----------------------------------------------------------
const MAIN_ITEM = {
  id: 'main',
  name: 'Website Bisnis',
  type: 'Main Item',
  rarity: 'Core Service',
  image: '/Assets/nara_coding.webp',
  color: '#F5C542',
  price: 4000,
  stats: [
    { value: '5+', label: 'halaman' },
    { value: 'ID·EN', label: 'bilingual' },
    { value: '100%', label: 'responsive' },
  ],
  description:
    'Website company profile profesional sebagai rumah digital bisnismu ; identitas, layanan, dan kontak resmi dalam satu tempat. Kami juga menerima brand identity settlement, serta pengembangan fitur/tools custom yang disesuaikan dengan kebutuhan bisnis klien.',
  details: [
    'Custom website multi-halaman',
    'Profil bisnis, layanan & kontak resmi',
    'Mobile responsive + fast loading',
    'Revisi desain hingga puas',
    'Konsultasi domain & hosting',
  ],
}

const ADDONS = [
  {
    id: 'branding',
    name: 'Cauldron',
    type: 'Add-On',
    image: '/Assets/brnd_biru.webp',
    color: '#0080FF',
    price: 1000,
    description: 'Brand identity settlement',
    details: [
      'Desain logo (3 konsep)',
      'Color palette & typography',
      'Social media kit 5 template',
      'Brand guidelines PDF',
    ],
  },
  {
    id: 'katalog',
    name: 'Curate',
    type: 'Add-On',
    image: '/Assets/brnd_oren.webp',
    color: '#FF8C2E',
    price: 1000,
    description: 'Content management',
    details: [
      'Fitur custom sesuai kebutuhan bisnis',
      'Contoh: invoice, PO, booking, dashboard',
      'Integrasi dengan sistem internal',
      'Konsultasi scope fitur gratis',
    ],
  },
]

const META_ICONS = [Squares2X2Icon, LanguageIcon, DevicePhoneMobileIcon]

/** Format harga dalam "K" menjadi teks juta: 1500 → "1,5" · 3000 → "3" */
function fmtJt(k: number): string {
  return (k / 1000).toLocaleString('id-ID')
}

export default function Products() {
  const [equipped, setEquipped] = useState<string[]>([])
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<RequestQuoteProduct | null>(null)

  const equippedAddons = ADDONS.filter((a) => equipped.includes(a.id))
  const total = equippedAddons.reduce((s, a) => s + a.price, MAIN_ITEM.price)

  const toggleEquip = (id: string) => {
    setEquipped((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleCheckout = () => {
    setSelectedProduct({
      title: [MAIN_ITEM.name, ...equippedAddons.map((a) => a.name)].join(' + '),
      price: `Est. Rp ${fmtJt(total)} Jt`,
      color: MAIN_ITEM.color,
      details: [...MAIN_ITEM.details, ...equippedAddons.flatMap((a) => a.details)],
    })
    setQuoteOpen(true)
  }

  return (
    <section id="produk" className="relative overflow-hidden bg-[#f7f7f5] py-12 md:py-16">
      <div className="relative mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        {/* -- Header: eyebrow + headline kiri, deskripsi + pill CTA kanan -- */}
        <div>
          <div>
            <h2 className="text-center text-[38px] uppercase leading-[0.95] tracking-tight sm:text-[48px] md:text-[56px]">
              <span className="font-prompt font-extrabold text-[#141414]">Susun</span>{' '}
              <span className="font-prompt font-extrabold text-[#757575]">
                Loadout<span className="text-[#F5C542]">.</span>
              </span>
            </h2>
            <p className="mt-3 text-center text-[13px] leading-relaxed text-[#6b6b70]">
              Mulai dari item utama, lalu pasang add-on sesuai kebutuhan bisnismu.
            </p>
          </div>
        </div>

        {/* -- Bento grid: 1 featured card + 2 add-on cards -- */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:mt-10 lg:grid-cols-[1.9fr_1fr_1fr]">
          {/* -- Featured: Website Bisnis -- */}
          <div className="relative col-span-2 min-h-[280px] overflow-hidden rounded-2xl bg-[#141414] lg:col-span-1 lg:min-h-[300px]">
            {/* Floating illustration */}
            <motion.div
              className="pointer-events-none absolute inset-y-0 right-[-10%] flex w-[62%] items-center justify-center"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ willChange: 'transform' }}
            >
              <img
                src={MAIN_ITEM.image}
                alt={MAIN_ITEM.name}
                className="w-[92%] object-contain"
                style={{ filter: 'drop-shadow(0 24px 32px rgba(0,0,0,0.45))' }}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </motion.div>

            {/* Readability scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-[#141414]/10"
            />

            {/* Graffiti backdrop kiri */}
            <img
              src="/Assets/grafiti2.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-[-25%] top-1/2 w-[110%] -translate-y-1/2 rotate-90 object-contain opacity-30"
              loading="lazy"
              decoding="async"
              draggable={false}
            />

            {/* Content */}
            <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
              <div className="max-w-[60%]">
                <h3 className="font-prompt text-[42px] font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-[52px]">
                  <span className="block">Website</span>
                  <span className="block text-[#F5C542]">
                    Bisnis<span className="text-[#F5C542]">.</span>
                  </span>
                </h3>
                <ul className="mt-3.5 space-y-1.5">
                  {MAIN_ITEM.stats.map((s, i) => {
                    const Icon = META_ICONS[i]
                    return (
                      <li key={s.label} className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#F5C542]" />
                        <span className="font-poppins text-[12px] text-white/75">
                          {s.value} {s.label}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    onClick={handleCheckout}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white py-2 pl-6 pr-2 font-poppins text-[12px] font-semibold text-[#141414] transition-all duration-300 hover:bg-[#f0f0f0] hover:shadow-lg"
                  >
                    Ambil Paket
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F5C542]">
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* -- Add-on cards -- */}
          {ADDONS.map((a) => {
            const isEq = equipped.includes(a.id)
            return (
              <motion.button
                key={a.id}
                type="button"
                onClick={() => toggleEquip(a.id)}
                whileTap={{ scale: 0.97 }}
                className="relative flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left transition-all duration-300"
                style={{
                  border: `1.5px solid ${isEq ? a.color : 'rgba(0,0,0,0.08)'}`,
                  boxShadow: isEq
                    ? `0 12px 30px ${a.color}30, 0 2px 8px rgba(0,0,0,0.08)`
                    : '0 2px 8px rgba(0,0,0,0.04)',
                }}
                aria-pressed={isEq}
                aria-label={`${isEq ? 'Lepas' : 'Pasang'} add-on ${a.name}`}
              >
                {/* Image area */}
                <div
                  className="relative min-h-[140px] flex-1 overflow-hidden"
                  style={{ background: `${a.color}0f` }}
                >
                  <img
                    src={a.image}
                    alt={a.name}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-300 ${
                      isEq ? 'scale-105' : 'opacity-50 grayscale'
                    }`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>

                {/* Text area */}
                <div className="px-4 py-3.5 pr-14">
                  <span
                    className="block font-poppins text-[13px] font-semibold leading-tight transition-colors duration-300"
                    style={{ color: isEq ? '#141414' : '#8a8a90' }}
                  >
                    {a.name}
                  </span>
                  <span className="mt-1.5 block font-poppins text-[10.5px] text-[#8a8a90]">
                    {a.description}
                  </span>
                </div>

                {/* Circular equip toggle */}
                <span
                  className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full transition-all duration-300"
                  style={{ background: isEq ? a.color : '#efefef' }}
                >
                  {isEq ? (
                    <CheckIcon className="h-4 w-4 text-white" />
                  ) : (
                    <PlusIcon className="h-4 w-4 text-[#8a8a90]" />
                  )}
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* -- Total bar -- */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#141414] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <span className="font-poppins text-[24px] font-extrabold tracking-tight text-white sm:text-[28px]">
              <span className="mr-1.5 text-[14px] font-semibold text-[#F5C542] sm:text-[16px]">Est.</span>
              Rp {fmtJt(total)} Jt
            </span>
            <span className="block text-[10px] text-white/45">
              {equippedAddons.length > 0
                ? `${equippedAddons.length} add-on terpasang: ${equippedAddons.map((a) => a.name).join(' + ')}`
                : 'Belum ada add-on terpasang'}
            </span>
          </div>
          <span className="font-poppins text-[10px] leading-relaxed text-white/40 sm:max-w-[240px] sm:text-right">
            Harga tertera hanya estimasi, fleksibel dan bisa disesuaikan berdasarkan kebutuhan.
          </span>
        </div>
      </div>

      <Suspense fallback={null}>
        {quoteOpen && (
          <RequestQuoteModal
            isOpen={quoteOpen}
            onClose={() => setQuoteOpen(false)}
            product={selectedProduct}
          />
        )}
      </Suspense>
    </section>
  )
}
