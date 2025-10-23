import { Decimal } from 'decimal.js'
import { Fraction } from 'fraction.js'
import { describe, expect, it } from 'vitest'
import { PrecisionCalculator } from '@/utils/calculations'

describe('Cross-Type Conversion Tests', () => {
  const calculator = new PrecisionCalculator()

  describe('Decimal to Fraction conversion', () => {
    it('should convert simple decimals to fractions', () => {
      const decimalResult = calculator.performCalculation('0.5', '0.25', '+', 'decimal')
      const fractionResult = calculator.performCalculation('1/2', '1/4', '+', 'fraction')

      expect(decimalResult.decimal.toNumber()).toBe(0.75)
      expect(fractionResult.fraction.valueOf()).toBe(0.75)
    })

    it('should maintain equivalence across types', () => {
      const decimalResult = calculator.performCalculation('0.75', '0.25', '+', 'decimal')
      const fractionResult = calculator.performCalculation('3/4', '1/4', '+', 'fraction')

      expect(decimalResult.decimal.toNumber()).toBe(1)
      expect(fractionResult.fraction.valueOf()).toBe(1)
    })

    it('should handle repeating decimals', () => {
      const decimalResult = calculator.performCalculation('0.333333', '0.666667', '+', 'decimal')
      const fractionResult = calculator.performCalculation('1/3', '2/3', '+', 'fraction')

      expect(decimalResult.decimal.toNumber()).toBeCloseTo(1, 5)
      expect(fractionResult.fraction.valueOf()).toBe(1)
    })
  })

  describe('Decimal to BigInt conversion', () => {
    it('should convert whole number decimals to bigint', () => {
      const decimalResult = calculator.performCalculation('5', '3', '+', 'decimal')
      const bigintResult = calculator.performCalculation('5', '3', '+', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBe(8)
      expect(bigintResult.bigint.toString()).toBe('8')
    })

    it('should handle truncation in bigint', () => {
      const decimalResult = calculator.performCalculation('10', '3', '/', 'decimal')
      const bigintResult = calculator.performCalculation('10', '3', '/', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBeCloseTo(3.333, 3)
      expect(bigintResult.bigint.toString()).toBe('3')
    })

    it('should maintain integer precision', () => {
      const decimalResult = calculator.performCalculation('1000000', '2000000', '+', 'decimal')
      const bigintResult = calculator.performCalculation('1000000', '2000000', '+', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBe(3000000)
      expect(bigintResult.bigint.toString()).toBe('3000000')
    })
  })

  describe('Fraction to BigInt conversion', () => {
    it('should convert whole number fractions to bigint', () => {
      const fractionResult = calculator.performCalculation('4/2', '6/2', '+', 'fraction')
      const bigintResult = calculator.performCalculation('2', '3', '+', 'bigint')

      expect(fractionResult.fraction.valueOf()).toBe(5)
      expect(bigintResult.bigint.toString()).toBe('5')
    })

    it('should handle fraction truncation', () => {
      const fractionResult = calculator.performCalculation('10/3', '5/3', '+', 'fraction')
      const bigintResult = calculator.performCalculation('3', '1', '+', 'bigint')

      expect(Math.floor(fractionResult.fraction.valueOf())).toBe(5)
      expect(bigintResult.bigint.toString()).toBe('4')
    })
  })

  describe('PrecisionNumber structure consistency', () => {
    it('should provide all three representations in decimal mode', () => {
      const result = calculator.performCalculation('5', '3', '+', 'decimal')

      expect(result.decimal).toBeDefined()
      expect(result.fraction).toBeDefined()
      expect(result.bigint).toBeDefined()
      expect(result.display).toBeDefined()
    })

    it('should provide all three representations in fraction mode', () => {
      const result = calculator.performCalculation('1/2', '1/4', '+', 'fraction')

      expect(result.decimal).toBeDefined()
      expect(result.fraction).toBeDefined()
      expect(result.bigint).toBeDefined()
      expect(result.display).toBeDefined()
    })

    it('should provide all three representations in bigint mode', () => {
      const result = calculator.performCalculation('5', '3', '+', 'bigint')

      expect(result.decimal).toBeDefined()
      expect(result.fraction).toBeDefined()
      expect(result.bigint).toBeDefined()
      expect(result.display).toBeDefined()
    })
  })

  describe('Manual type conversion utilities', () => {
    it('should convert decimal to fraction manually', () => {
      const decimalValue = new Decimal('0.5')
      const fractionValue = new Fraction(decimalValue.toString())

      expect(decimalValue.toNumber()).toBe(0.5)
      expect(fractionValue.valueOf()).toBe(0.5)
    })

    it('should convert fraction to decimal manually', () => {
      const fractionValue = new Fraction('1/2')
      const decimalValue = new Decimal(fractionValue.valueOf())

      expect(fractionValue.valueOf()).toBe(0.5)
      expect(decimalValue.toNumber()).toBe(0.5)
    })

    it('should convert decimal to bigint manually', () => {
      const decimalValue = new Decimal('123.456')
      const bigintValue = BigInt(decimalValue.floor().toString())

      expect(bigintValue.toString()).toBe('123')
    })

    it('should maintain precision during manual conversions', () => {
      const preciseDecimal = new Decimal('0.123456789012345678901234567890')
      const convertedFraction = new Fraction(preciseDecimal.toString())

      expect(convertedFraction.valueOf()).toBeCloseTo(preciseDecimal.toNumber(), 15)
    })
  })

  describe('Cross-type operation equivalence', () => {
    it('should produce equivalent results for simple addition', () => {
      const decimalResult = calculator.performCalculation('2', '3', '+', 'decimal')
      const fractionResult = calculator.performCalculation('2', '3', '+', 'fraction')
      const bigintResult = calculator.performCalculation('2', '3', '+', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBe(5)
      expect(fractionResult.fraction.valueOf()).toBe(5)
      expect(bigintResult.bigint.toString()).toBe('5')
    })

    it('should produce equivalent results for simple multiplication', () => {
      const decimalResult = calculator.performCalculation('4', '5', '*', 'decimal')
      const fractionResult = calculator.performCalculation('4', '5', '*', 'fraction')
      const bigintResult = calculator.performCalculation('4', '5', '*', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBe(20)
      expect(fractionResult.fraction.valueOf()).toBe(20)
      expect(bigintResult.bigint.toString()).toBe('20')
    })

    it('should handle division differences appropriately', () => {
      const decimalResult = calculator.performCalculation('10', '3', '/', 'decimal')
      const fractionResult = calculator.performCalculation('10', '3', '/', 'fraction')
      const bigintResult = calculator.performCalculation('10', '3', '/', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBeCloseTo(3.333, 3)
      expect(fractionResult.fraction.valueOf()).toBeCloseTo(3.333, 3)
      expect(bigintResult.bigint.toString()).toBe('3')
    })
  })

  describe('Precision loss detection', () => {
    it('should detect precision differences in decimal vs fraction', () => {
      const decimalResult = calculator.performCalculation('1', '3', '/', 'decimal')
      const fractionResult = calculator.performCalculation('1', '3', '/', 'fraction')

      // Decimal has finite precision
      expect(decimalResult.display).toMatch(/^0\.3+/)
      // Fraction maintains exact representation
      expect(fractionResult.display).toBe('1/3')
    })

    it('should detect truncation in bigint operations', () => {
      const decimalResult = calculator.performCalculation('7.5', '2.5', '+', 'decimal')
      const bigintResult = calculator.performCalculation('7.5', '2.5', '+', 'bigint')

      expect(decimalResult.decimal.toNumber()).toBe(10)
      expect(bigintResult.bigint.toString()).toBe('9')
    })
  })

  describe('Complex cross-type scenarios', () => {
    it('should handle mixed precision requirements', () => {
      const result1 = calculator.performCalculation('0.1', '0.2', '+', 'decimal')
      const result2 = calculator.performCalculation('1/10', '1/5', '+', 'fraction')

      expect(result1.decimal.toNumber()).toBeCloseTo(0.3, 10)
      expect(result2.fraction.valueOf()).toBe(0.3)
    })

    it('should handle large number conversions', () => {
      const largeNum = '12345678901234567'
      const decimalResult = calculator.performCalculation(largeNum, '1', '+', 'decimal')
      const bigintResult = calculator.performCalculation(largeNum, '1', '+', 'bigint')

      expect(decimalResult.decimal.toString()).toBe('12345678901234568')
      expect(bigintResult.bigint.toString()).toBe('12345678901234568')
    })
  })
})
