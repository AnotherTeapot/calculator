import { describe, expect, it } from 'vitest'
import { PrecisionCalculator } from '@/utils/calculations'

describe('Fraction Precision Edge Cases', () => {
  const calculator = new PrecisionCalculator()

  describe('Mixed number formats', () => {
    it('should handle mixed number formats', () => {
      const result = calculator.performCalculation('1.5', '1/2', '+', 'fraction')
      expect(result.display).toBe('2')
    })

    it('should handle decimal to fraction conversion', () => {
      const result = calculator.performCalculation('0.5', '0.25', '+', 'fraction')
      expect(result.display).toBe('3/4')
    })

    it('should handle whole numbers as fractions', () => {
      const result = calculator.performCalculation('5', '3', '+', 'fraction')
      expect(result.display).toBe('8')
    })
  })

  describe('Improper fractions', () => {
    it('should handle improper fractions', () => {
      const result = calculator.performCalculation('7/3', '5/3', '+', 'fraction')
      expect(result.display).toBe('4')
    })

    it('should handle improper fraction subtraction', () => {
      const result = calculator.performCalculation('10/3', '7/3', '-', 'fraction')
      expect(result.display).toBe('1')
    })

    it('should handle improper fraction multiplication', () => {
      const result = calculator.performCalculation('5/2', '3/2', '*', 'fraction')
      expect(result.display).toBe('15/4')
    })
  })

  describe('Fraction simplification', () => {
    it('should simplify common fractions', () => {
      const result = calculator.performCalculation('2/4', '2/4', '+', 'fraction')
      expect(result.display).toBe('1')
    })

    it('should simplify to lowest terms', () => {
      const result = calculator.performCalculation('6/8', '3/8', '+', 'fraction')
      expect(result.display).toBe('9/8')
    })

    it('should handle fractions that simplify to whole numbers', () => {
      const result = calculator.performCalculation('3/2', '3/2', '+', 'fraction')
      expect(result.display).toBe('3')
    })
  })

  describe('Complex fraction operations', () => {
    it('should handle nested fraction operations', () => {
      const result1 = calculator.performCalculation('1/2', '1/3', '+', 'fraction')
      const result2 = calculator.performCalculation(result1.display, '1/6', '+', 'fraction')
      expect(result2.display).toBe('1')
    })

    it('should handle fraction division resulting in reciprocal', () => {
      const result = calculator.performCalculation('1/2', '2/1', '/', 'fraction')
      expect(result.display).toBe('1/4')
    })

    it('should handle multiplication by reciprocal', () => {
      const result = calculator.performCalculation('3/4', '4/3', '*', 'fraction')
      expect(result.display).toBe('1')
    })
  })

  describe('Negative fractions', () => {
    it('should handle negative fraction addition', () => {
      const result = calculator.performCalculation('-1/2', '1/4', '+', 'fraction')
      expect(result.display).toBe('-1/4')
    })

    it('should handle negative fraction subtraction', () => {
      const result = calculator.performCalculation('1/2', '-1/4', '-', 'fraction')
      expect(result.display).toBe('3/4')
    })

    it('should handle negative fraction multiplication', () => {
      const result = calculator.performCalculation('-1/2', '1/3', '*', 'fraction')
      expect(result.display).toBe('-1/6')
    })

    it('should handle double negative', () => {
      const result = calculator.performCalculation('-1/2', '-1/2', '*', 'fraction')
      expect(result.display).toBe('1/4')
    })
  })

  describe('Repeating decimals', () => {
    it('should handle repeating decimal approximations', () => {
      const result = calculator.performCalculation('0.333333', '0.666667', '+', 'fraction')
      expect(result.fraction.valueOf()).toBeCloseTo(1, 5)
    })

    it('should handle 1/3 as decimal', () => {
      const result = calculator.performCalculation('0.3333333333', '0.3333333333', '+', 'fraction')
      expect(result.fraction.valueOf()).toBeCloseTo(0.6666666666, 8)
    })
  })

  describe('Edge cases', () => {
    it('should handle zero numerator', () => {
      const result = calculator.performCalculation('0/1', '1/2', '+', 'fraction')
      expect(result.display).toBe('1/2')
    })

    it('should handle unit fractions', () => {
      const result = calculator.performCalculation('1/2', '1/3', '+', 'fraction')
      expect(result.display).toBe('5/6')
    })

    it('should handle large numerators and denominators', () => {
      const result = calculator.performCalculation('100/200', '150/300', '+', 'fraction')
      expect(result.display).toBe('1')
    })
  })
})
