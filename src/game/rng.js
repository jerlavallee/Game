export function hashSeed(value) {
  let h = 2166136261;
  for (const c of String(value)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export class RNG {
  constructor(seed) { this.state = hashSeed(seed) || 0x9e3779b9; }
  next() { let t = this.state += 0x6d2b79f5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  int(max) { return Math.floor(this.next() * max); }
  pick(items) { return items[this.int(items.length)]; }
  shuffle(items) { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = this.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  weighted(entries) { let roll = this.next() * entries.reduce((s, x) => s + x.weight, 0); for (const e of entries) { roll -= e.weight; if (roll <= 0) return e.value; } return entries.at(-1).value; }
}
