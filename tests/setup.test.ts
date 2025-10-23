import { describe, expect, it } from 'vitest'

describe('Project Setup', () => {
  it('should have a working test environment', () => {
    expect(true).toBe(true)
  })

  it('should be able to import types', () => {
    const operator: '+' | '-' | '*' | '/' = '+'
    expect(operator).toBe('+')
  })
})
