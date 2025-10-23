import { describe, expect, it } from 'vitest'
import { PrecisionCalculator } from '@/utils/calculations'

describe('BigInt Precision Edge Cases', () => {
  const calculator = new PrecisionCalculator()

  describe('Very large integers', () => {
    it('should handle extremely large addition', () => {
      const a = '999999999999999999999999999999'
      const b = '111111111111111111111111111111'
      const result = calculator.performCalculation(a, b, '+', 'bigint')
      expect(result.bigint.toString()).toMatch(/^[0-9]+$/)
      expect(result.bigint.toString().length).toBeGreaterThan(29)
    })

    it('should handle large number subtraction', () => {
      const a = '999999999999999999999999999999'
      const b = '111111111111111111111111111111'
      const result = calculator.performCalculation(a, b, '-', 'bigint')
      expect(result.bigint.toString()).toMatch(/^[0-9]+$/)
    })

    it('should handle large number multiplication', () => {
      const a = '123456789012345678'
      const b = '987654321098765432'
      const result = calculator.performCalculation(a, b, '*', 'bigint')
      expect(result.bigint.toString()).toMatch(/^[0-9]+$/)
      expect(result.bigint.toString().length).toBeGreaterThan(30)
    })
  })

  describe('Integer division truncation', () => {
    it('should truncate division results', () => {
      const result = calculator.performCalculation('10', '3', '/', 'bigint')
      expect(result.bigint.toString()).toBe('3')
    })

    it('should handle division with large remainder', () => {
      const result = calculator.performCalculation('100', '7', '/', 'bigint')
      expect(result.bigint.toString()).toBe('14')
    })

    it('should handle exact division', () => {
      const result = calculator.performCalculation('100', '10', '/', 'bigint')
      expect(result.bigint.toString()).toBe('10')
    })

    it('should truncate negative division', () => {
      const result = calculator.performCalculation('-10', '3', '/', 'bigint')
      expect(result.bigint.toString()).toBe('-3')
    })
  })

  describe('Negative large integers', () => {
    it('should handle negative large integers', () => {
      const result = calculator.performCalculation('-100', '1', '+', 'bigint')
      expect(result.bigint.toString()).toBe('-99')
    })

    it('should handle negative subtraction', () => {
      const result = calculator.performCalculation('-100', '-50', '-', 'bigint')
      expect(result.bigint.toString()).toBe('-50')
    })

    it('should handle negative multiplication', () => {
      const result = calculator.performCalculation('-10', '5', '*', 'bigint')
      expect(result.bigint.toString()).toBe('-50')
    })

    it('should handle double negative multiplication', () => {
      const result = calculator.performCalculation('-10', '-5', '*', 'bigint')
      expect(result.bigint.toString()).toBe('50')
    })
  })

  describe('Decimal input handling', () => {
    it('should truncate decimal inputs', () => {
      const result = calculator.performCalculation('10.7', '3.2', '+', 'bigint')
      expect(result.bigint.toString()).toBe('13')
    })

    it('should handle decimal division', () => {
      const result = calculator.performCalculation('10.9', '2.1', '/', 'bigint')
      expect(result.bigint.toString()).toBe('5')
    })

    it('should truncate before operation', () => {
      const result = calculator.performCalculation('5.9', '2.1', '*', 'bigint')
      expect(result.bigint.toString()).toBe('10')
    })
  })

  describe('Zero and one operations', () => {
    it('should handle zero addition', () => {
      const result = calculator.performCalculation('0', '0', '+', 'bigint')
      expect(result.bigint.toString()).toBe('0')
    })

    it('should handle multiplication by zero', () => {
      const result = calculator.performCalculation('999999999999', '0', '*', 'bigint')
      expect(result.bigint.toString()).toBe('0')
    })

    it('should handle multiplication by one', () => {
      const result = calculator.performCalculation('123456789', '1', '*', 'bigint')
      expect(result.bigint.toString()).toBe('123456789')
    })

    it('should handle addition with zero', () => {
      const result = calculator.performCalculation('123456789', '0', '+', 'bigint')
      expect(result.bigint.toString()).toBe('123456789')
    })
  })

  describe('Powers of ten', () => {
    it('should handle powers of ten addition', () => {
      const result = calculator.performCalculation('1000000000', '1000000000', '+', 'bigint')
      expect(result.bigint.toString()).toBe('2000000000')
    })

    it('should handle powers of ten multiplication', () => {
      const result = calculator.performCalculation('1000', '1000000', '*', 'bigint')
      expect(result.bigint.toString()).toBe('1000000000')
    })

    it('should handle large powers of ten', () => {
      const a = '1' + '0'.repeat(20)
      const b = '1' + '0'.repeat(20)
      const result = calculator.performCalculation(a, b, '+', 'bigint')
      expect(result.bigint.toString()).toBe('2' + '0'.repeat(20))
    })
  })

  describe('Boundary values', () => {
    it('should handle maximum safe integer', () => {
      const max = '9007199254740991'
      const result = calculator.performCalculation(max, '1', '+', 'bigint')
      expect(result.bigint.toString()).toBe('9007199254740992')
    })

    it('should exceed JavaScript number limits', () => {
      const large = '9007199254740992'
      const result = calculator.performCalculation(large, large, '+', 'bigint')
      expect(result.bigint.toString()).toBe('18014398509481984')
    })
  })
})
