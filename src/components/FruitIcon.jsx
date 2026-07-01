import { createLucideIcon, Apple, Cherry, Grape } from 'lucide-react'

const Pear = createLucideIcon('pear', [
  [
    'path',
    {
      d: 'M12 21.5c1.3 0 2.6-.7 4-.7 2.9 0 5-2.3 5-6.4C21 9.5 18 4.5 12 4c-5.5.5-8.5 5.5-8.5 10.4 0 4.1 2.1 6.4 5 6.4 1.4 0 2.7.7 4 .7Z',
    },
  ],
  ['path', { d: 'M12 4c0-1.5.8-2.8 1.8-3.8' }],
  ['path', { d: 'M13.8 2.5c.8.3 1.5 1 2 2' }],
])

const Peach = createLucideIcon('peach', [
  [
    'path',
    {
      d: 'M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z',
    },
  ],
  ['path', { d: 'M12 6c-1 2-1.5 4-1 6' }],
  ['path', { d: 'M10 2c1 .5 2 2 2 5' }],
])

const Lemon = createLucideIcon('lemon', [
  [
    'path',
    {
      d: 'M7.5 12.5c-1-4.5 1.5-9 6-10 3-.8 6.2 1 7.8 4 1.6 3 1 6.5-1.5 9S13 19 10.5 18c-2-.8-3.5-3-3-5.5Z',
    },
  ],
  ['path', { d: 'M13.5 2.5c.6 1 1.4 1.6 2.5 1.8' }],
])

const Orange = createLucideIcon('orange', [
  ['circle', { cx: '12', cy: '13', r: '8' }],
  ['path', { d: 'M12 5c0-1.2.7-2.2 1.6-2.8' }],
  ['path', { d: 'M13.6 3.5c.7.4 1.2 1 1.4 1.8' }],
  ['path', { d: 'M12 13h.01' }],
])

const fruitIcons = {
  manzana: Apple,
  pera: Pear,
  citrico: Orange,
  mandarina: Orange,
  limon: Lemon,
  durazno: Peach,
  nectarina: Peach,
  ciruela: Cherry,
  granada: Grape,
  'uva-tinta': Grape,
  'uva-blanca': Grape,
}

const tintaVarieties = [
  'cabernet', 'carmenère', 'carmenere', 'merlot', 'syrah',
  'malbec', 'pinot noir', 'petit verdot', 'cabernet franc',
]

const blancaVarieties = [
  'sauvignon', 'chardonnay', 'gewürztraminer', 'gewurztraminer',
  'riesling', 'viognier', 'semillón', 'semillon',
]

export function getFruitKey(type) {
  const t = type.toLowerCase()
  if (t.includes('uva')) return 'uva-tinta'
  if (blancaVarieties.some((v) => t.includes(v))) return 'uva-blanca'
  if (tintaVarieties.some((v) => t.includes(v))) return 'uva-tinta'
  if (t.includes('manzana')) return 'manzana'
  if (t.includes('pera')) return 'pera'
  if (t.includes('cítrico') || t.includes('citrico') || t.includes('navel') || t.includes('valencia')) return 'citrico'
  if (t.includes('mandarina')) return 'mandarina'
  if (t.includes('limón') || t.includes('limon')) return 'limon'
  if (t.includes('durazno')) return 'durazno'
  if (t.includes('nectarina')) return 'nectarina'
  if (t.includes('ciruela')) return 'ciruela'
  if (t.includes('granada')) return 'granada'
  if (t.includes('uva') || t.includes('vinifera')) return 'uva-tinta'
  return 'manzana'
}

export default function FruitIcon({ type, size = 32, className = '' }) {
  const key = getFruitKey(type)
  const Icon = fruitIcons[key] || Apple
  return <Icon size={size} className={className} strokeWidth={1.75} />
}
