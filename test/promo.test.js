// test/promo.test.js
import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('BIENVENUE10 retire 10 % du montant', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('MOINS5 retire 5 €', () => {
    expect(appliquerCodePromo(50, 'MOINS5')).toBe(45)
  })

  it('MOINS5 ne descend jamais sous 0 € pour un montant inférieur à 5 €', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('lève une erreur pour un code inconnu', () => {
    expect(() => appliquerCodePromo(50, 'FAUX'))
      .toThrow('Code promo invalide')
  })

  it('lève une erreur pour un montant négatif', () => {
    expect(() => appliquerCodePromo(-10, 'BIENVENUE10'))
      .toThrow('Montant invalide')
  })

  it('lève une erreur pour un montant non numérique', () => {
    expect(() => appliquerCodePromo('abc', 'BIENVENUE10'))
      .toThrow('Montant invalide')
  })
})
