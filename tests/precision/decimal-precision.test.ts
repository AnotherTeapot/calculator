import { describe, expect, it } from 'vitest'
import { PrecisionCalculator } from '@/utils/calculations'

describe('Decimal Precision Edge Cases', () => {
  const calculator = new PrecisionCalculator(100)

  describe('Scientific notation handling', () => {
    it('should handle scientific notation addition', () => {
      const result = calculator.performCalculation('0.0000000001', '0.0000000002', '+', 'decimal')
      expect(result.decimal.toString()).toBe('3e-10')
    })

    it('should handle scientific notation multiplication', () => {
      const result = calculator.performCalculation('100000', '2000', '*', 'decimal')
      expect(result.decimal.toNumber()).toBe(200000000)
    })

    it('should handle very small numbers', () => {
      const a = '0.' + '0'.repeat(49) + '1'
      const b = '0.' + '0'.repeat(49) + '1'
      const result = calculator.performCalculation(a, b, '+', 'decimal')
      expect(result.decimal.toString()).toBe('2e-50')
    })
  })

  describe('Chain calculations', () => {
    it('should maintain precision in chain calculations', () => {
      let result = calculator.performCalculation('1', '3', '/', 'decimal')
      result = calculator.performCalculation(result.display, '3', '*', 'decimal')
      expect(result.decimal.toNumber()).toBeCloseTo(1, 10)
    })

    it('should handle multiple operations without precision loss', () => {
      let result = calculator.performCalculation('100', '7', '/', 'decimal')
      result = calculator.performCalculation(result.display, '7', '*', 'decimal')
      expect(result.decimal.toNumber()).toBeCloseTo(100, 10)
    })

    it('should maintain precision through complex chain', () => {
      let result = calculator.performCalculation('0.1', '0.1', '+', 'decimal')
      result = calculator.performCalculation(result.display, '0.1', '+', 'decimal')
      expect(result.decimal.toString()).toBe('0.3')
    })
  })

  describe('Extreme precision scenarios', () => {
    it('should handle numbers with many decimal places', () => {
      const a = '3.141592653589793238462643383279502884197'
      const b = '2.718281828459045235360287471352662497757'
      const result = calculator.performCalculation(a, b, '+', 'decimal')
      expect(result.decimal.toString()).toMatch(/^5\.859874482/)
    })

    it('should handle subtraction with near-equal values', () => {
      const a = '1.0000000000000001'
      const b = '1.0000000000000000'
      const result = calculator.performCalculation(a, b, '-', 'decimal')
      expect(result.decimal.toNumber()).toBeCloseTo(0.0000000000000001, 16)
    })

    it('should handle multiplication of very precise numbers', () => {
      const result = calculator.performCalculation('1.23456789', '9.87654321', '*', 'decimal')
      expect(result.decimal.toString()).toMatch(/^12\.19326311/)
    })
  })

  describe('Boundary conditions', () => {
    it('should handle zero operations', () => {
      const result = calculator.performCalculation('0', '0', '+', 'decimal')
      expect(result.decimal.toString()).toBe('0')
    })

    it('should handle negative zero', () => {
      const result = calculator.performCalculation('-0', '0', '+', 'decimal')
      expect(result.decimal.toString()).toBe('0')
    })

    it('should handle operations with one', () => {
      const result = calculator.performCalculation('123.456', '1', '*', 'decimal')
      expect(result.decimal.toString()).toBe('123.456')
    })

    it('should handle division resulting in repeating decimal', () => {
      const result = calculator.performCalculation('1', '3', '/', 'decimal')
      expect(result.decimal.toString()).toMatch(/^0\.3+/)
    })
  })

  describe('Precision configuration', () => {
    it('should respect different precision settings', () => {
      const lowPrecCalc = new PrecisionCalculator(10)
      const highPrecCalc = new PrecisionCalculator(50)

      const lowResult = lowPrecCalc.performCalculation('1', '3', '/', 'decimal')
      const highResult = highPrecCalc.performCalculation('1', '3', '/', 'decimal')

      expect(lowPrecCalc.getPrecision()).toBe(10)
      expect(highPrecCalc.getPrecision()).toBe(50)
      expect(lowResult.decimal.decimalPlaces()).toBeLessThanOrEqual(10)
      expect(highResult.decimal.decimalPlaces()).toBeLessThanOrEqual(50)
    })

    it('should handle precision at maximum setting', () => {
      const maxPrecCalc = new PrecisionCalculator(100)
      const result = maxPrecCalc.performCalculation('1', '7', '/', 'decimal')
      expect(result.decimal.decimalPlaces()).toBeLessThanOrEqual(100)
    })
  })
})
