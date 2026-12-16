import { useSyncExternalStore } from 'react'
import D from './locales.ts'

export type Lang = 'en' | 'hi' | 'mr'
const idx = { hi: 0, mr: 1 } as const
const tag = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' }
let lang: Lang = 'en'
try { const s = localStorage.getItem('lang'); if (s === 'hi' || s === 'mr') lang = s } catch { /* private mode */ }
if (typeof document !== 'undefined') document.documentElement.lang = tag[lang]
const subs = new Set<() => void>()

export const useLang = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => lang)
export const setLang = (l: Lang) => {
  lang = l
  try { localStorage.setItem('lang', l) } catch { /* private mode */ }
  document.documentElement.lang = tag[l]
  subs.forEach(f => f())
}
// English text is the key. {name}-style placeholders are filled from vars.
export const t = (k: string, v: Record<string, string | number> = {}) =>
  (lang === 'en' ? k : D[k]?.[idx[lang]] ?? k).replace(/\{(\w+)\}/g, (_, n) => String(v[n] ?? ''))
