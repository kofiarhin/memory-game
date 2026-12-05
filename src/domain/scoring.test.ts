import { describe, expect, it } from 'vitest'
import { calculateRoundScore } from './scoring'

describe('calculateRoundScore', () => {
  it('rewards longer sequences progressively', () => {
    expect(calculateRoundScore(3)).toBe(90)
    expect(calculateRoundScore(4)).toBe(160)
    expect(calculateRoundScore(6)).toBe(360)
  })
  it.each([0, -1, 0.5, 1.5, Number.NaN, Infinity, -Infinity])(
    'returns zero for an invalid sequence length (%s)',
    (length) => {
      expect(calculateRoundScore(length)).toBe(0)
    },
  )
})
