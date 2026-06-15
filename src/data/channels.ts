export interface Channel {
  name: string
  code: string
  flag: string
}

export interface Match {
  d: string   // date YYYY-MM-DD
  t: string   // time HH:MM
  g?: string  // group letter
  h: string   // home team
  a: string   // away team
  v?: string  // venue
  sc?: string // score "X-Y"
  st?: string // status: ft, live, 1H, 2H, HT, ns
}

export const CHANNELS: Channel[] = [
  { name: 'CazeTV', code: 'cazetv', flag: 'br' },
  { name: 'PTV Sports', code: 'ptv', flag: 'pk' },
  { name: 'Las Estrellas', code: 'las', flag: 'mx' },
  { name: 'Azteca', code: 'azt', flag: 'mx' },
  { name: 'More Than Sports', code: 'mts', flag: 'de' },
  { name: 'DD Sports', code: 'dds', flag: 'in' },
  { name: 'ČT Sport', code: 'ct', flag: 'cz' },
]

export function getStreamUrl(channel: Channel): string {
  const rawLinks: Record<string, string> = {
    cazetv: 'https://dfr80qz435crc.cloudfront.net/MNOP/Amagi/Caze/Caze_TV_BR/Caze_TV.m3u8',
    ptv: 'http://103.250.28.74:8000/play/a019/index.m3u8',
    las: 'https://channel01-onlymex.akamaized.net/hls/live/2022749/event01/index.m3u8',
    azt: 'https://jmp2.uk/plu-65cf60d166eec80008724e6f.m3u8',
    mts: 'https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8',
    dds: 'https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8',
    ct: 'http://88.212.15.19/live/test_ctsport_25p/playlist.m3u8',
  }

  const rawUrl = rawLinks[channel.code]
  if (rawUrl) {
    // Return raw URL langsung (tidak pakai localhost)
    return rawUrl
  }
  
  return ''
}

// ─── Group Data (48 teams) ────────────────────────────
export interface Team {
  name: string
  flag: string
}

export const GROUPS: Record<string, Team[]> = {
  A: [
    { name: 'Mexico', flag: 'mx' },
    { name: 'South Africa', flag: 'za' },
    { name: 'South Korea', flag: 'kr' },
    { name: 'Czechia', flag: 'cz' },
  ],
  B: [
    { name: 'Canada', flag: 'ca' },
    { name: 'Bosnia', flag: 'ba' },
    { name: 'Qatar', flag: 'qa' },
    { name: 'Switzerland', flag: 'ch' },
  ],
  C: [
    { name: 'Brazil', flag: 'br' },
    { name: 'Morocco', flag: 'ma' },
    { name: 'Haiti', flag: 'ht' },
    { name: 'Scotland', flag: 'gb-sct' },
  ],
  D: [
    { name: 'United States', flag: 'us' },
    { name: 'Paraguay', flag: 'py' },
    { name: 'Australia', flag: 'au' },
    { name: 'Türkiye', flag: 'tr' },
  ],
  E: [
    { name: 'Germany', flag: 'de' },
    { name: 'Curaçao', flag: 'cw' },
    { name: "Côte d'Ivoire", flag: 'ci' },
    { name: 'Ecuador', flag: 'ec' },
  ],
  F: [
    { name: 'Netherlands', flag: 'nl' },
    { name: 'Japan', flag: 'jp' },
    { name: 'Sweden', flag: 'se' },
    { name: 'Tunisia', flag: 'tn' },
  ],
  G: [
    { name: 'Belgium', flag: 'be' },
    { name: 'Egypt', flag: 'eg' },
    { name: 'Iran', flag: 'ir' },
    { name: 'New Zealand', flag: 'nz' },
  ],
  H: [
    { name: 'Spain', flag: 'es' },
    { name: 'Cabo Verde', flag: 'cv' },
    { name: 'Saudi Arabia', flag: 'sa' },
    { name: 'Uruguay', flag: 'uy' },
  ],
  I: [
    { name: 'France', flag: 'fr' },
    { name: 'Senegal', flag: 'sn' },
    { name: 'Iraq', flag: 'iq' },
    { name: 'Norway', flag: 'no' },
  ],
  J: [
    { name: 'Argentina', flag: 'ar' },
    { name: 'Algeria', flag: 'dz' },
    { name: 'Austria', flag: 'at' },
    { name: 'Jordan', flag: 'jo' },
  ],
  K: [
    { name: 'Portugal', flag: 'pt' },
    { name: 'Congo DR', flag: 'cd' },
    { name: 'Uzbekistan', flag: 'uz' },
    { name: 'Colombia', flag: 'co' },
  ],
  L: [
    { name: 'England', flag: 'gb-eng' },
    { name: 'Croatia', flag: 'hr' },
    { name: 'Ghana', flag: 'gh' },
    { name: 'Panama', flag: 'pa' },
  ],
}

// ─── Name aliases for ESPN API → our names ────────────
const ALIASES: Record<string, string> = {
  'Bosnia-Herzegovina': 'Bosnia',
  'Bosnia And Herzegovina': 'Bosnia',
  'Bosnia and Herzegovina': 'Bosnia',
  'Cape Verde': 'Cabo Verde',
  'Ivory Coast': "Côte d'Ivoire",
  'Czech Republic': 'Czechia',
  Turkey: 'Türkiye',
  USA: 'United States',
  US: 'United States',
  'S Korea': 'South Korea',
  'S. Korea': 'South Korea',
  'Korea Republic': 'South Korea',
  'DR Congo': 'Congo DR',
  Congo: 'Congo DR',
  'N Zealand': 'New Zealand',
  Curacao: 'Curaçao',
}

export function cleanName(s: string): string {
  if (!s || typeof s !== 'string') return ''
  return s
    .replace(/[\u{1F1E0}-\u{1F1FF}]{2}/gu, '')
    .replace(/[\u{1F3F3}\uFE0F\u200D\u{1F3FF}]/gu, '')
    .replace(
      /[\u2600-\u27BF\uFE00-\uFEFF\u{1F300}-\u{1FAFF}\u200D\u20E3\u{1F0A0}-\u{1F0FF}\u{1FA70}-\u{1FAFF}]/gu,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim()
}

export function normName(s: string): string {
  const c = cleanName(s)
  return ALIASES[c] || c
}

export function getFlagCode(name: string): string {
  if (!name) return 'xx'
  const norm = normName(name)
  for (const list of Object.values(GROUPS)) {
    for (const t of list) {
      if (t.name === norm || t.name === name) return t.flag
      if (t.name.includes(norm) || norm.includes(t.name)) return t.flag
    }
  }
  const clean = cleanName(name)
  for (const list of Object.values(GROUPS)) {
    for (const t of list) {
      if (t.name === clean) return t.flag
      if (t.name.includes(clean) || clean.includes(t.name)) return t.flag
    }
  }
  return 'xx'
}

export function isPlaceholder(name: string): boolean {
  const clean = cleanName(name)
  return /^(Group|Round|Third Place|Winner|2nd Place)/i.test(clean)
}
