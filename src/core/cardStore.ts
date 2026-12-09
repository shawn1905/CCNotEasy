/* ==========================================================================
   CCNotEasy Collectible Card Unlock Evaluator & Local Persistence
   Pure client-side storage (compatible with existing saves, zero schema break)
   ========================================================================== */

import { COLLECTIBLE_CARDS, type CollectibleCard } from '../content/cards.ts'
import type { ChapterBundle, SaveState, SceneNode } from './schema.ts'

const CARD_STORE_KEY = 'ccnoteasy:cards:v1'

export interface UnlockedCardRecord {
  id: string
  unlockedAt: number
  viaChapterId: string
  viaEndingTitle: string
}

export interface CardVaultState {
  unlocked: Record<string, UnlockedCardRecord>
  clearedChapters: string[]
}

const EMPTY_VAULT: CardVaultState = {
  unlocked: {},
  clearedChapters: [],
}

export function loadCardVault(): CardVaultState {
  try {
    const raw = localStorage.getItem(CARD_STORE_KEY)
    if (!raw) return { unlocked: {}, clearedChapters: [] }
    const parsed = JSON.parse(raw) as Partial<CardVaultState>
    return {
      unlocked: parsed.unlocked && typeof parsed.unlocked === 'object' ? parsed.unlocked : {},
      clearedChapters: Array.isArray(parsed.clearedChapters) ? parsed.clearedChapters : [],
    }
  } catch {
    return { ...EMPTY_VAULT, unlocked: {}, clearedChapters: [] }
  }
}

export function saveCardVault(vault: CardVaultState): void {
  try {
    localStorage.setItem(CARD_STORE_KEY, JSON.stringify(vault))
  } catch {
    // ignore quota errors
  }
}

/**
 * Evaluate which new collectible cards are unlocked when a player reaches an ending node.
 * Persists immediately and returns the newly unlocked cards (empty if none new).
 */
export function evaluateEndingCardUnlocks(
  bundle: ChapterBundle,
  save: SaveState,
  endingNode: SceneNode,
): { vault: CardVaultState; newlyUnlocked: CollectibleCard[] } {
  const end = endingNode.ending
  if (!end) {
    return { vault: loadCardVault(), newlyUnlocked: [] }
  }

  const vault = loadCardVault()
  const isCollapse = Boolean(end.isCollapse)
  const chapterId = bundle.id
  const endingId = endingNode.id

  if (!isCollapse && !vault.clearedChapters.includes(chapterId)) {
    vault.clearedChapters = [...vault.clearedChapters, chapterId]
  }

  const toUnlock: string[] = []

  // 能品：荀彧 — 首次通关任意章节（非崩盘）
  if (!isCollapse) {
    toUnlock.push('card_xunyu')
  }

  // 能品：郭嘉 — 官渡或赤壁进入任意结局
  if (chapterId === 'ch02-guandu' || chapterId === 'ch01-red-cliffs') {
    toUnlock.push('card_guojia')
  }

  // 能品：鸡肋退兵 — 汉中章任意非崩盘结局
  if (chapterId === 'ch05-hanzhong' && !isCollapse) {
    toUnlock.push('card_hanzhong')
  }

  // 妙品：典韦 — 宛城章任意非崩盘结局
  if (chapterId === 'ch03-wancheng' && !isCollapse) {
    toUnlock.push('card_dianwei')
  }

  // 妙品：吕布 — 白门楼章任意非崩盘结局
  if (chapterId === 'ch04-baimenlou' && !isCollapse) {
    toUnlock.push('card_lubu')
  }

  // 妙品：曹氏旧账 — 官渡或赤壁动用曹氏脏招并走至非崩盘结局
  if (
    (chapterId === 'ch02-guandu' || chapterId === 'ch01-red-cliffs') &&
    !isCollapse &&
    save.dirtyTricks.length > 0
  ) {
    toUnlock.push('card_dirty_ledger')
  }

  // 神品：雪夜焚乌巢 — 官渡史实奇胜
  if (chapterId === 'ch02-guandu' && endingId === 'E_guandu_canon') {
    toUnlock.push('card_wuchao')
  }

  // 神品：曹操 — 通关任意 3 个不同章节
  if (vault.clearedChapters.length >= 3) {
    toUnlock.push('card_caocao')
  }

  const newlyUnlocked: CollectibleCard[] = []
  const now = Date.now()
  for (const id of toUnlock) {
    if (!vault.unlocked[id]) {
      const spec = COLLECTIBLE_CARDS.find((c) => c.id === id)
      if (spec) {
        vault.unlocked[id] = {
          id,
          unlockedAt: now,
          viaChapterId: chapterId,
          viaEndingTitle: end.title,
        }
        newlyUnlocked.push(spec)
      }
    }
  }

  saveCardVault(vault)
  return { vault, newlyUnlocked }
}
