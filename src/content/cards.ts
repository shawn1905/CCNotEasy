/* ==========================================================================
   CCNotEasy Jian'an Antique Silk-Scroll Collectible Cards Catalog
   3 Tiers (from Tang Dynasty painting canon): 神品 / 妙品 / 能品
   ========================================================================== */

export type CardTier = 'shen' | 'miao' | 'neng'
export type CardCategory = 'figure' | 'moment' | 'ledger'

export interface CollectibleCard {
  id: string
  name: string
  epithet: string
  tier: CardTier
  tierLabel: '神品' | '妙品' | '能品'
  category: CardCategory
  categoryLabel: '人物名帖' | '名场面卷' | '曹氏旧账'
  eraTag: string
  /** Relative path under public/ (resolved with Vite base './') */
  artPath: string
  /** Hint shown on locked silhouette card */
  unlockHint: string
  /** Primary historical citation shown on card back (《三国志》裴注 / 《资治通鉴》) */
  sourceQuote: string
  sourceCite: string
  /** Concise note on card back */
  curatorialNote: string
}

export const CARD_TIER_ORDER: Record<CardTier, number> = {
  shen: 0,
  miao: 1,
  neng: 2,
}

export const COLLECTIBLE_CARDS: CollectibleCard[] = [
  {
    id: 'card_caocao',
    name: '曹操',
    epithet: '魏武本纪',
    tier: 'shen',
    tierLabel: '神品',
    category: 'figure',
    categoryLabel: '人物名帖',
    eraTag: '建安二十四载',
    artPath: 'cards/card_caocao.webp',
    unlockHint: '通关任意三卷不同篇章，收齐三方账簿',
    sourceQuote: '设使国家无有孤，不知当几人称帝，几人称王。',
    sourceCite: '《三国志·武帝纪》裴注引《让县自明本志令》',
    curatorialNote: '治世之能臣，乱世之奸雄。账簿日日压顶，退一步便是万丈深渊。',
  },
  {
    id: 'card_wuchao',
    name: '雪夜焚乌巢',
    epithet: '官渡奇胜',
    tier: 'shen',
    tierLabel: '神品',
    category: 'moment',
    categoryLabel: '名场面卷',
    eraTag: '建安五年冬',
    artPath: 'cards/card_wuchao.webp',
    unlockHint: '于官渡之战达成史实奇胜结局',
    sourceQuote: '公乃留曹洪守，自将步骑五千人夜往，会明至。淳于琼等望见公兵少，出陈门外。公急击之，琼退保营，遂攻之。',
    sourceCite: '《三国志·武帝纪》',
    curatorialNote: '人衔枚，马缚口，诈称袁公遣兵益备。五千死士一把火，烧穿十年河北粮仓。',
  },
  {
    id: 'card_dianwei',
    name: '典韦',
    epithet: '古之恶来',
    tier: 'miao',
    tierLabel: '妙品',
    category: 'figure',
    categoryLabel: '人物名帖',
    eraTag: '建安二年春',
    artPath: 'cards/card_dianwei.webp',
    unlockHint: '于宛城之变走至任意非崩盘结局',
    sourceQuote: '韦战于门中，贼不得入。兵遂散从他门并入。时韦校尚有十余人，皆殊死战，无不一当十。',
    sourceCite: '《三国志·典韦传》',
    curatorialNote: '所执大戟长斧已在帐中，门破而不退半步。宛城夜雨里，守住了中军最后一道门闩。',
  },
  {
    id: 'card_lubu',
    name: '吕布',
    epithet: '白门楼飞将',
    tier: 'miao',
    tierLabel: '妙品',
    category: 'figure',
    categoryLabel: '人物名帖',
    eraTag: '建安三年冬',
    artPath: 'cards/card_lubu.webp',
    unlockHint: '于下邳白门楼走至任意非崩盘结局',
    sourceQuote: '布曰：「明公所患不过于布，今已服矣，天下不足忧。明公将步，令布将骑，则天下不足定也。」',
    sourceCite: '《三国志·吕布传》',
    curatorialNote: '沂泗倒灌下邳城，侯成宋宪反水绑缚。飞将乞命之语犹在耳畔，主簿王必一言断生死。',
  },
  {
    id: 'card_dirty_ledger',
    name: '曹氏旧账',
    epithet: '乱世枭雄',
    tier: 'miao',
    tierLabel: '妙品',
    category: 'ledger',
    categoryLabel: '曹氏旧账',
    eraTag: '官渡 · 赤壁',
    artPath: 'cards/card_dirty_ledger.webp',
    unlockHint: '于官渡或赤壁动用至少一手曹氏脏招并走至终局',
    sourceQuote: '太祖以粮少，私谓主者曰：「如何？」主者曰：「可以小斛以足之。」太祖曰：「善。」后军中言太祖欺众。',
    sourceCite: '《三国志·武帝纪》裴注引《曹瞒传》',
    curatorialNote: '小斛足粮、虚报八十万、借火清降营——活下来靠的是狠手，账本上每一笔都记着高息。',
  },
  {
    id: 'card_xunyu',
    name: '荀彧',
    epithet: '王佐之才',
    tier: 'neng',
    tierLabel: '能品',
    category: 'figure',
    categoryLabel: '人物名帖',
    eraTag: '建安许都',
    artPath: 'cards/card_xunyu.webp',
    unlockHint: '首次通关任意一卷篇章',
    sourceQuote: '公以十分居一之众，画地而守之，扼其喉而不得进，已半年矣。情见势竭，必将有变，此用奇之时，不可失也。',
    sourceCite: '《三国志·荀彧传》',
    curatorialNote: '前线断粮欲退之际，许都一纸手书引楚汉荥阳成皋旧事，稳住半壁军心。',
  },
  {
    id: 'card_guojia',
    name: '郭嘉',
    epithet: '遗计鬼才',
    tier: 'neng',
    tierLabel: '能品',
    category: 'figure',
    categoryLabel: '人物名帖',
    eraTag: '官渡 · 赤壁',
    artPath: 'cards/card_guojia.webp',
    unlockHint: '于官渡或赤壁走至任意结局',
    sourceQuote: '及至赤壁之役，大疫，烧船，叹曰：「郭奉孝在，不使孤至此。」',
    sourceCite: '《三国志·郭嘉传》',
    curatorialNote: '十胜十败论定军心，北征乌桓轻骑突进。每遇江风起时，大帐里总觉少了一把折扇。',
  },
  {
    id: 'card_hanzhong',
    name: '鸡肋退兵',
    epithet: '汉中收官',
    tier: 'neng',
    tierLabel: '能品',
    category: 'moment',
    categoryLabel: '名场面卷',
    eraTag: '建安二十四年夏',
    artPath: 'cards/card_hanzhong.webp',
    unlockHint: '于汉中斜谷走至任意非崩盘结局',
    sourceQuote: '夫鸡肋，弃之如可惜，食之无所得，以比汉中，知王欲还也。',
    sourceCite: '《三国志·武帝纪》裴注引《九州春秋》',
    curatorialNote: '褒斜道断、阳平关峙。大军粮尽于秦岭南麓，止损北撤比硬拼更见老成。',
  },
]

export function getCardById(id: string): CollectibleCard | undefined {
  return COLLECTIBLE_CARDS.find((c) => c.id === id)
}
