import { useState } from 'react'
import {
  CARD_TIER_ORDER,
  COLLECTIBLE_CARDS,
  type CardTier,
  type CollectibleCard,
} from '../content/cards.ts'
import type { CardVaultState } from '../core/cardStore.ts'
import { audioEngine } from './audioEngine.ts'

interface CardGalleryModalProps {
  vault: CardVaultState
  initialCardId?: string | null
  onClose: () => void
}

type FilterMode = 'all' | CardTier

export function CardGalleryModal({ vault, initialCardId, onClose }: CardGalleryModalProps) {
  const [filter, setFilter] = useState<FilterMode>('all')
  const [inspectId, setInspectId] = useState<string | null>(initialCardId ?? null)
  const [flipped, setFlipped] = useState(false)

  const unlockedCount = COLLECTIBLE_CARDS.filter((c) => Boolean(vault.unlocked[c.id])).length

  const sorted = [...COLLECTIBLE_CARDS]
    .filter((c) => filter === 'all' || c.tier === filter)
    .sort((a, b) => {
      const ua = vault.unlocked[a.id] ? 0 : 1
      const ub = vault.unlocked[b.id] ? 0 : 1
      if (ua !== ub) return ua - ub
      return CARD_TIER_ORDER[a.tier] - CARD_TIER_ORDER[b.tier]
    })

  const inspectCard: CollectibleCard | null = inspectId
    ? COLLECTIBLE_CARDS.find((c) => c.id === inspectId) ?? null
    : null
  const inspectRecord = inspectCard ? vault.unlocked[inspectCard.id] : undefined

  return (
    <div
      className="cc-modal-bg"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (inspectCard) {
            setInspectId(null)
            setFlipped(false)
          } else {
            onClose()
          }
        }
      }}
    >
      <div className="cc-modal-sheet cc-gallery-sheet">
        <div className="cc-gallery-head">
          <div>
            <div className="cc-gallery-kicker">// 建安画阁 · 古绢藏卡</div>
            <div className="cc-gallery-sub">
              已藏 <strong>{unlockedCount}</strong> / {COLLECTIBLE_CARDS.length} 卷 · 通关各章与关键抉择解锁
            </div>
          </div>
          <button type="button" className="cc-back-link" onClick={onClose}>
            合卷
          </button>
        </div>

        <div className="cc-gallery-tabs" role="tablist" aria-label="画品筛选">
          {(
            [
              ['all', `全卷 (${COLLECTIBLE_CARDS.length})`],
              ['shen', '神品'],
              ['miao', '妙品'],
              ['neng', '能品'],
            ] as [FilterMode, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`cc-gallery-tab${filter === key ? ' is-on' : ''}`}
              onClick={() => {
                audioEngine.playExpose()
                setFilter(key)
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="cc-card-grid">
          {sorted.map((card) => {
            const rec = vault.unlocked[card.id]
            const unlocked = Boolean(rec)
            return (
              <button
                key={card.id}
                type="button"
                className={`cc-scroll-card is-${card.tier}${unlocked ? ' is-unlocked' : ' is-locked'}`}
                onClick={() => {
                  audioEngine.playExpose()
                  setInspectId(card.id)
                  setFlipped(false)
                }}
              >
                <div className="cc-scroll-art-wrap">
                  {unlocked ? (
                    <img
                      src={card.artPath}
                      alt={`${card.epithet}·${card.name}`}
                      className="cc-scroll-art"
                      loading="lazy"
                    />
                  ) : (
                    <div className="cc-scroll-locked-art">
                      <span className="cc-scroll-lock-glyph">未启封</span>
                      <span className="cc-scroll-lock-hint">{card.unlockHint}</span>
                    </div>
                  )}
                  <span className={`cc-tier-seal is-${card.tier}`}>{card.tierLabel}</span>
                </div>
                <div className="cc-scroll-meta">
                  <div className="cc-scroll-title">{unlocked ? card.name : '？？？'}</div>
                  <div className="cc-scroll-epithet">
                    {unlocked ? `${card.epithet} · ${card.categoryLabel}` : card.categoryLabel}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {inspectCard && (
        <div
          className="cc-card-inspect-bg"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setInspectId(null)
              setFlipped(false)
            }
          }}
        >
          <div className="cc-card-inspect-wrap">
            <div className="cc-card-inspect-bar">
              <span className={`cc-tier-pill is-${inspectCard.tier}`}>
                {inspectCard.tierLabel} · {inspectCard.categoryLabel} · {inspectCard.eraTag}
              </span>
              <button
                type="button"
                className="cc-back-link"
                onClick={() => {
                  setInspectId(null)
                  setFlipped(false)
                }}
              >
                返回画阁
              </button>
            </div>

            {inspectRecord ? (
              <>
                <div
                  className={`cc-flip-stage${flipped ? ' is-flipped' : ''}`}
                  onClick={() => {
                    audioEngine.playExpose()
                    setFlipped((v) => !v)
                  }}
                >
                  <div className={`cc-flip-card is-${inspectCard.tier}`}>
                    <div className="cc-flip-face cc-flip-front">
                      <img
                        src={inspectCard.artPath}
                        alt={`${inspectCard.epithet}·${inspectCard.name}`}
                        className="cc-inspect-img"
                      />
                      <div className="cc-inspect-caption">
                        <div>
                          <div className="cc-inspect-epithet">{inspectCard.epithet}</div>
                          <div className="cc-inspect-name">{inspectCard.name}</div>
                        </div>
                        <span className={`cc-tier-seal is-${inspectCard.tier}`}>{inspectCard.tierLabel}</span>
                      </div>
                    </div>

                    <div className="cc-flip-face cc-flip-back">
                      <div className="cc-back-inner">
                        <div className="cc-back-kicker">
                          {inspectCard.tierLabel} · {inspectCard.eraTag}
                        </div>
                        <h3 className="cc-back-title">
                          {inspectCard.epithet} · {inspectCard.name}
                        </h3>
                        <blockquote className="cc-back-quote">「{inspectCard.sourceQuote}」</blockquote>
                        <div className="cc-back-cite">—— {inspectCard.sourceCite}</div>
                        <p className="cc-back-note">{inspectCard.curatorialNote}</p>
                        <div className="cc-back-record">
                          <div>收录出处：{inspectRecord.viaEndingTitle}</div>
                          <div>
                            入阁时间：{new Date(inspectRecord.unlockedAt).toLocaleDateString('zh-CN')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="cc-inspect-actions">
                  <button
                    type="button"
                    className="cc-btn-secondary"
                    style={{ marginTop: 0, flex: 1 }}
                    onClick={() => {
                      audioEngine.playExpose()
                      setFlipped((v) => !v)
                    }}
                  >
                    {flipped ? '翻看正面古画' : '翻看背面史料注'}
                  </button>
                  <a
                    href={inspectCard.artPath}
                    download={`${inspectCard.id}.webp`}
                    className="cc-btn-secondary"
                    style={{ marginTop: 0, textAlign: 'center', textDecoration: 'none', padding: '10px 14px' }}
                  >
                    保存画卷
                  </a>
                </div>
              </>
            ) : (
              <div className="cc-locked-detail">
                <div className="cc-scroll-lock-glyph" style={{ fontSize: 18 }}>
                  此卷尚未启封
                </div>
                <p style={{ margin: '10px 0 0', fontSize: 13, lineHeight: 1.7, color: 'var(--fg)' }}>
                  解锁线索：{inspectCard.unlockHint}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
