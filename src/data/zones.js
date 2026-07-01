export const zones = [
  {
    id: 1,
    cropType: 'fruit',
    primaryCrop: 'Uvas',
    name: 'Cuartel Norte-Oeste',
    area: '12.4 ha',
    areaHa: 12.4,
    trees: 1840,
    fruitCount: 45200,
    avgSize: '6.8 cm',
    avgSizeCm: 6.8,
    health: 87,
    humidity: 42,
    lastInspection: '28 May 2026',
    description: 'Cuartel con mayor exposición solar y suelo franco-arcilloso.',
    fruits: [
      { type: 'Uvas', count: 18200, color: '#6b21a8', size: '305 g', sizeCm: 305, hasVideo: true },
      { type: 'Manzanas', count: 12400, color: '#374151', size: '7.0 cm', sizeCm: 7.0 },
      { type: 'Peras', count: 8200, color: '#6b7280', size: '6.5 cm', sizeCm: 6.5 },
      { type: 'Ciruelas', count: 6400, color: '#d1d5db', size: '5.8 cm', sizeCm: 5.8 },
    ],
    monthlyYield: [
      { month: 'Ene', kg: 0 },
      { month: 'Feb', kg: 0 },
      { month: 'Mar', kg: 1200 },
      { month: 'Abr', kg: 4800 },
      { month: 'May', kg: 9100 },
    ],
    polygon: '0,0 50,0 50,48 0,48',
    diseases: [
      {
        name: 'Mildiu',
        category: 'hongo',
        pathogen: 'Plasmopara viticola',
        affectedCrop: 'Uvas',
        severity: 'leve',
        affectedPct: 3.2,
        affectedTrees: 59,
        status: 'monitoreo',
        symptoms: 'Manchas aceitosas en hojas y racimos.',
        action: 'Fungicida cúprico preventivo antes de floración.',
      },
      {
        name: 'Oídio',
        category: 'hongo',
        pathogen: 'Erysiphe necator',
        affectedCrop: 'Uvas',
        severity: 'leve',
        affectedPct: 1.8,
        affectedTrees: 33,
        status: 'controlada',
        symptoms: 'Polvo blanco en brotes jóvenes.',
        action: 'Azufre en brotes sensibles.',
      },
    ],
  },
  {
    id: 2,
    cropType: 'fruit',
    primaryCrop: 'Manzanas',
    name: 'Zona Norte-Este',
    area: '15.8 ha',
    areaHa: 15.8,
    trees: 2310,
    fruitCount: 56200,
    avgSize: '7.1 cm',
    avgSizeCm: 7.1,
    health: 92,
    humidity: 38,
    lastInspection: '27 May 2026',
    description: 'Bloque principal con riego por goteo automatizado.',
    fruits: [
      { type: 'Manzanas', count: 24500, color: '#374151', size: '7.4 cm', sizeCm: 7.4 },
      { type: 'Peras', count: 15800, color: '#6b7280', size: '6.8 cm', sizeCm: 6.8 },
      { type: 'Cítricos', count: 11200, color: '#9ca3af', size: '6.2 cm', sizeCm: 6.2 },
      { type: 'Ciruelas', count: 4700, color: '#d1d5db', size: '5.5 cm', sizeCm: 5.5 },
    ],
    monthlyYield: [
      { month: 'Ene', kg: 5800 },
      { month: 'Feb', kg: 6200 },
      { month: 'Mar', kg: 7400 },
      { month: 'Abr', kg: 9800 },
      { month: 'May', kg: 11200 },
    ],
    polygon: '50,0 100,0 100,48 50,48',
    diseases: [
      {
        name: 'Mancha foliar',
        category: 'hongo',
        pathogen: 'Marssonina coronaria',
        affectedCrop: 'Manzanas',
        severity: 'leve',
        affectedPct: 1.2,
        affectedTrees: 28,
        status: 'controlada',
        symptoms: 'Manchas circulares marrones en hojas.',
        action: 'Recolección de hojas caídas y fungicida otoñal.',
      },
      {
        name: 'Ácaro rojo',
        category: 'plaga',
        pathogen: 'Panonychus ulmi',
        affectedCrop: 'Peras',
        severity: 'leve',
        affectedPct: 0.9,
        affectedTrees: 21,
        status: 'controlada',
        symptoms: 'Bronceado fino en envés de hojas.',
        action: 'Aceite mineral en dormancia.',
      },
    ],
  },
  {
    id: 3,
    cropType: 'fruit',
    primaryCrop: 'Manzanas',
    name: 'Zona Sur-Oeste',
    area: '11.2 ha',
    areaHa: 11.2,
    trees: 1620,
    fruitCount: 38500,
    avgSize: '6.4 cm',
    avgSizeCm: 6.4,
    health: 78,
    humidity: 51,
    lastInspection: '26 May 2026',
    description: 'Zona con sombra parcial y suelo más húmedo.',
    fruits: [
      { type: 'Manzanas', count: 14200, color: '#374151', size: '6.6 cm', sizeCm: 6.6 },
      { type: 'Peras', count: 9800, color: '#6b7280', size: '6.1 cm', sizeCm: 6.1 },
      { type: 'Mandarinas', count: 8900, color: '#9ca3af', size: '5.2 cm', sizeCm: 5.2 },
      { type: 'Nectarinas', count: 5600, color: '#d1d5db', size: '6.3 cm', sizeCm: 6.3 },
    ],
    monthlyYield: [
      { month: 'Ene', kg: 3100 },
      { month: 'Feb', kg: 3800 },
      { month: 'Mar', kg: 5200 },
      { month: 'Abr', kg: 6100 },
      { month: 'May', kg: 7400 },
    ],
    polygon: '0,48 50,48 50,100 0,100',
    diseases: [
      {
        name: 'Cudricosis',
        category: 'hongo',
        pathogen: 'Taphrina deformans',
        affectedCrop: 'Nectarinas',
        severity: 'moderada',
        affectedPct: 8.4,
        affectedTrees: 136,
        status: 'tratamiento',
        symptoms: 'Hojas deformes y amarillentas.',
        action: 'Fungicida cuprico en pre-brotación.',
      },
      {
        name: 'Anthracnosis',
        category: 'hongo',
        pathogen: 'Colletotrichum gloeosporioides',
        affectedCrop: 'Mandarinas',
        severity: 'leve',
        affectedPct: 3.6,
        affectedTrees: 58,
        status: 'monitoreo',
        symptoms: 'Lesiones hundidas en frutos.',
        action: 'Poda sanitaria y fungicida post-floración.',
      },
    ],
  },
  {
    id: 4,
    cropType: 'fruit',
    primaryCrop: 'Uvas',
    name: 'Cuartel Sur-Este',
    area: '14.6 ha',
    areaHa: 14.6,
    trees: 2180,
    fruitCount: 51800,
    avgSize: '6.9 cm',
    avgSizeCm: 6.9,
    health: 85,
    humidity: 45,
    lastInspection: '29 May 2026',
    description: 'Cuartel de alta productividad.',
    fruits: [
      { type: 'Uvas', count: 19800, color: '#6b21a8', size: '298 g', sizeCm: 298, hasVideo: true },
      { type: 'Manzanas', count: 13600, color: '#374151', size: '7.0 cm', sizeCm: 7.0 },
      { type: 'Cítricos', count: 10400, color: '#9ca3af', size: '6.2 cm', sizeCm: 6.2 },
      { type: 'Peras', count: 8000, color: '#6b7280', size: '6.7 cm', sizeCm: 6.7 },
    ],
    monthlyYield: [
      { month: 'Ene', kg: 0 },
      { month: 'Feb', kg: 0 },
      { month: 'Mar', kg: 2400 },
      { month: 'Abr', kg: 5500 },
      { month: 'May', kg: 10100 },
    ],
    polygon: '50,48 100,48 100,100 50,100',
    diseases: [
      {
        name: 'Oídio',
        category: 'hongo',
        pathogen: 'Erysiphe necator',
        affectedCrop: 'Uvas',
        severity: 'leve',
        affectedPct: 2.8,
        affectedTrees: 61,
        status: 'monitoreo',
        symptoms: 'Polvo blanco en hojas.',
        action: 'Azufre preventivo en brotación.',
      },
      {
        name: 'Botrytis',
        category: 'hongo',
        pathogen: 'Botrytis cinerea',
        affectedCrop: 'Uvas',
        severity: 'leve',
        affectedPct: 2.5,
        affectedTrees: 55,
        status: 'controlada',
        symptoms: 'Podredumbre gris en racimos.',
        action: 'Raleo de hojas y fungicida.',
      },
    ],
  },
]

export const kpiData = [
  { label: 'Total Racimos', value: '189,300', icon: 'grape' },
  { label: 'Cepas Activas', value: '7,950', icon: 'vine' },
  { label: 'Salud Promedio', value: '85.5%', icon: 'heart' },
  { label: 'Superficie Total', value: '54 ha', icon: 'map' },
]

export function getCropLabels(cropType = 'fruit') {
  if (cropType === 'vine') {
    return {
      total: 'Total racimos',
      perUnit: 'Racimos por cepa',
      units: 'racimos',
      unitShort: 'rac/ha',
      plants: 'cepas',
      plantsCapital: 'Cepas',
      varietiesTitle: 'Cultivo detectado',
      sizeLabel: 'Peso promedio',
      sizeDetail: 'Peso',
      countChart: 'Racimos en el cuartel',
      countTooltip: 'Racimos',
      sizeChartTitle: 'Peso',
      sizeChartDesc: 'Peso promedio del racimo (g)',
      sizeUnit: 'g',
      sizeDomain: [0, 400],
      healthyMsg: 'Todas las cepas en condición sanitaria óptima.',
      diseaseChart: 'Cepas afectadas',
    }
  }
  return {
    total: 'Total frutas',
    perUnit: 'Frutas por árbol',
    units: 'frutas',
    unitShort: 'fr/ha',
    plants: 'árboles',
    plantsCapital: 'Árboles',
    varietiesTitle: 'Cultivos en la zona',
    sizeLabel: 'Tamaño promedio',
    sizeDetail: 'Tamaño',
    countChart: 'Frutas en la zona',
    countTooltip: 'Frutas',
    sizeChartTitle: 'Tamaño',
    sizeChartDesc: 'Diámetro promedio (cm)',
    sizeUnit: 'cm',
    sizeDomain: [0, 8],
    healthyMsg: 'Todos los árboles en condición sanitaria óptima.',
    diseaseChart: 'Árboles afectados',
  }
}

export function getZoneStats(zone) {
  const fruitsPerTree = Math.round(zone.fruitCount / zone.trees)
  const densityPerHa = Math.round(zone.fruitCount / zone.areaHa)
  const totalYield = zone.monthlyYield.reduce((s, m) => s + m.kg, 0)
  return { fruitsPerTree, densityPerHa, totalYield }
}

export const diseaseCategories = {
  hongo: { label: 'Hongo', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  bacteria: { label: 'Bacteria', color: 'bg-orange-50 text-orange-700 border-orange-200' },
  plaga: { label: 'Plaga', color: 'bg-violet-50 text-violet-700 border-violet-200' },
}

export const severityStyles = {
  leve: { label: 'Leve', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  moderada: { label: 'Moderada', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  severa: { label: 'Severa', color: 'bg-red-50 text-red-700 border-red-200' },
}

export const statusStyles = {
  controlada: { label: 'Controlada', color: 'text-emerald-600' },
  monitoreo: { label: 'En monitoreo', color: 'text-amber-600' },
  tratamiento: { label: 'En tratamiento', color: 'text-orange-600' },
  critica: { label: 'Crítica', color: 'text-red-600' },
}

export function getDiseaseSummary(zone) {
  const diseases = zone.diseases ?? []
  const totalAffected = diseases.reduce((s, d) => s + d.affectedTrees, 0)
  const byCategory = diseases.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] ?? 0) + 1
    return acc
  }, {})
  const needsTreatment = diseases.filter((d) => d.status === 'tratamiento' || d.severity === 'severa').length
  return { totalAffected, byCategory, needsTreatment, count: diseases.length }
}
