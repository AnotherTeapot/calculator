import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCalculator } from '@/composables/useCalculator'

describe('useCalculator', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should initialize with default values', () => {
    const calculator = useCalculator()

    expect(calculator.formattedDisplay.value).toBe('0')
    expect(calculator.expressionDisplay.value).toBe('')
    expect(calculator.isResult.value).toBe(false)
    expect(calculator.currentOperator.value).toBe(null)
  })

  it('should handle number input', () => {
    const calculator = useCalculator()

    calculator.inputNumber('5')
    expect(calculator.formattedDisplay.value).toBe('5')

    calculator.inputNumber('3')
    expect(calculator.formattedDisplay.value).toBe('53')
  })

  it('should handle decimal input', () => {
    const calculator = useCalculator()

    calculator.inputNumber('5')
    calculator.inputDecimal()
    expect(calculator.formattedDisplay.value).toBe('5.')

    calculator.inputNumber('5')
    expect(calculator.formattedDisplay.value).toBe('5.5')
  })

  it('should perform basic calculations', () => {
    const calculator = useCalculator()

    calculator.inputNumber('5')
    calculator.inputOperator('+')
    calculator.inputNumber('3')
    calculator.calculate()

    expect(calculator.formattedDisplay.value).toBe('8')
    expect(calculator.isResult.value).toBe(true)
  })

  it('should clear all values', () => {
    const calculator = useCalculator()

    calculator.inputNumber('5')
    calculator.inputOperator('+')
    calculator.inputNumber('3')
    calculator.clear()

    expect(calculator.formattedDisplay.value).toBe('0')
    expect(calculator.expressionDisplay.value).toBe('')
    expect(calculator.currentOperator.value).toBe(null)
  })
})
