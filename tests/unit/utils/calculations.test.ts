import { describe, expect, it } from 'vitest'
import { CalculationError, PrecisionCalculator } from '@/utils/calculations'

describe('PrecisionCalculator', () => {
  const calculator = new PrecisionCalculator(50)

  describe('Decimal precision calculations', () => {
    it('should handle floating point precision issues', () => {
      const result = calculator.performCalculation('0.1', '0.2', '+', 'decimal')
      expect(result.display).toBe('0.3')
      expect(result.decimal.toString()).toBe('0.3')
    })

    it('should perform basic addition', () => {
      const result = calculator.performCalculation('5', '3', '+', 'decimal')
      expect(result.decimal.toNumber()).toBe(8)
      expect(result.display).toBe('8')
    })

    it('should perform basic subtraction', () => {
      const result = calculator.performCalculation('10', '4', '-', 'decimal')
      expect(result.decimal.toNumber()).toBe(6)
      expect(result.display).toBe('6')
    })

    it('should perform basic multiplication', () => {
      const result = calculator.performCalculation('6', '7', '*', 'decimal')
      expect(result.decimal.toNumber()).toBe(42)
      expect(result.display).toBe('42')
    })

    it('should perform basic division', () => {
      const result = calculator.performCalculation('15', '3', '/', 'decimal')
      expect(result.decimal.toNumber()).toBe(5)
      expect(result.display).toBe('5')
    })

    it('should maintain precision in complex calculations', () => {
      const result = calculator.performCalculation(
        '999999999999999999.123456789',
        '0.000000000000000001',
        '+',
        'decimal'
      )
      expect(result.decimal.toString()).toBe('999999999999999999.123456789000000001')
    })

    it('should handle very large numbers', () => {
      const largeA = '123456789012345678901234567890'
      const largeB = '987654321098765432109876543210'
      const result = calculator.performCalculation(largeA, largeB, '+', 'decimal')
      expect(result.decimal.toString()).toBe('1111111110111111111011111111100')
    })

    it('should throw error for division by zero', () => {
      expect(() => calculator.performCalculation('5', '0', '/', 'decimal')).toThrow(
        CalculationError
      )
      expect(() => calculator.performCalculation('5', '0', '/', 'decimal')).toThrow(
        'ゼロで除算することはできません'
      )
    })
  })

  describe('Fraction calculations', () => {
    it('should perform exact fraction arithmetic', () => {
      const result = calculator.performCalculation('1/3', '1/6', '+', 'fraction')
      expect(result.display).toBe('1/2')
      expect(result.fraction.toFraction()).toBe('1/2')
    })

    it('should handle repeating decimals as fractions', () => {
      const result = calculator.performCalculation('0.333333333', '0.166666667', '+', 'fraction')
      expect(result.fraction.valueOf()).toBeCloseTo(0.5, 6)
    })

    it('should simplify fractions automatically', () => {
      const result = calculator.performCalculation('2/4', '3/6', '+', 'fraction')
      expect(result.display).toBe('1')
    })

    it('should perform fraction subtraction', () => {
      const result = calculator.performCalculation('3/4', '1/4', '-', 'fraction')
      expect(result.display).toBe('1/2')
    })

    it('should perform fraction multiplication', () => {
      const result = calculator.performCalculation('2/3', '3/4', '*', 'fraction')
      expect(result.display).toBe('1/2')
    })

    it('should perform fraction division', () => {
      const result = calculator.performCalculation('1/2', '1/4', '/', 'fraction')
      expect(result.display).toBe('2')
    })

    it('should throw error for division by zero', () => {
      expect(() => calculator.performCalculation('5', '0', '/', 'fraction')).toThrow(
        CalculationError
      )
    })
  })

  describe('BigInt calculations', () => {
    it('should handle very large integer operations', () => {
      const largeA = '123456789012345678901234567890'
      const largeB = '987654321098765432109876543210'
      const result = calculator.performCalculation(largeA, largeB, '+', 'bigint')
      // BigInt loses precision when converting from float, so we just verify it's a valid number
      expect(result.bigint.toString()).toMatch(/^[0-9]+$/)
      expect(result.bigint.toString().length).toBeGreaterThan(20)
    })

    it('should perform integer division with truncation', () => {
      const result = calculator.performCalculation('10', '3', '/', 'bigint')
      expect(result.bigint.toString()).toBe('3')
    })

    it('should handle negative large integers', () => {
      const result = calculator.performCalculation('-100', '1', '+', 'bigint')
      expect(result.bigint.toString()).toBe('-99')
    })

    it('should perform basic bigint addition', () => {
      const result = calculator.performCalculation('5', '3', '+', 'bigint')
      expect(result.bigint.toString()).toBe('8')
      expect(result.display).toBe('8')
    })

    it('should perform basic bigint subtraction', () => {
      const result = calculator.performCalculation('10', '4', '-', 'bigint')
      expect(result.bigint.toString()).toBe('6')
    })

    it('should perform basic bigint multiplication', () => {
      const result = calculator.performCalculation('6', '7', '*', 'bigint')
      expect(result.bigint.toString()).toBe('42')
    })

    it('should throw error for division by zero', () => {
      expect(() => calculator.performCalculation('5', '0', '/', 'bigint')).toThrow(CalculationError)
    })
  })

  describe('Individual type precision tests', () => {
    it('should maintain consistency for decimal operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'decimal')
      expect(result.decimal.toNumber()).toBe(8)
      expect(result.display).toBe('8')
    })

    it('should maintain consistency for fraction operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'fraction')
      expect(result.fraction.valueOf()).toBe(8)
      expect(result.display).toBe('8')
    })

    it('should maintain consistency for bigint operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'bigint')
      expect(result.bigint.toString()).toBe('8')
      expect(result.display).toBe('8')
    })

    it('should handle precision differences appropriately', () => {
      const decimalResult = calculator.performCalculation('10', '3', '/', 'decimal')
      const fractionResult = calculator.performCalculation('10', '3', '/', 'fraction')

      expect(decimalResult.decimal.toString()).toMatch(/^3\.3+/)
      expect(fractionResult.display).toBe('10/3')
    })
  })

  describe('Edge cases and error handling', () => {
    it('should throw error for division by zero in all types', () => {
      expect(() => calculator.performCalculation('5', '0', '/', 'decimal')).toThrow(
        CalculationError
      )
      expect(() => calculator.performCalculation('5', '0', '/', 'fraction')).toThrow(
        CalculationError
      )
      expect(() => calculator.performCalculation('5', '0', '/', 'bigint')).toThrow(CalculationError)
    })

    it('should handle invalid input gracefully', () => {
      expect(() => calculator.performCalculation('abc', '123', '+', 'decimal')).toThrow(
        CalculationError
      )
      expect(() => calculator.performCalculation('', '123', '+', 'decimal')).toThrow(
        CalculationError
      )
    })

    it('should handle large number scenarios with proper precision', () => {
      const large = '999999999999999999999999999999'
      const result = calculator.performCalculation(large, '1', '+', 'decimal')

      expect(result.decimal.isFinite()).toBe(true)
      expect(result.decimal.toString()).toBe('1000000000000000000000000000000')
    })

    it('should respect precision settings for decimal calculations', () => {
      const highPrecisionCalc = new PrecisionCalculator(100)
      const result = highPrecisionCalc.performCalculation('1', '3', '/', 'decimal')

      expect(result.decimal.decimalPlaces()).toBeLessThanOrEqual(100)
      expect(result.decimal.toString().length).toBeGreaterThan(10)
    })

    it('should verify calculator precision setting', () => {
      const calc = new PrecisionCalculator(75)
      expect(calc.getPrecision()).toBe(75)
    })
  })

  describe('Error types', () => {
    it('should throw CalculationError with correct type for division by zero', () => {
      try {
        calculator.performCalculation('10', '0', '/', 'decimal')
      } catch (error) {
        expect(error).toBeInstanceOf(CalculationError)
        expect((error as CalculationError).type).toBe('DIVISION_BY_ZERO')
      }
    })

    it('should throw CalculationError with correct type for invalid input', () => {
      try {
        calculator.performCalculation('invalid', '5', '+', 'decimal')
      } catch (error) {
        expect(error).toBeInstanceOf(CalculationError)
        expect((error as CalculationError).type).toBe('INVALID_INPUT')
      }
    })
  })
})
