import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCalculatorStore } from '@/stores/calculator'

describe('useCalculatorStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('初期状態', () => {
    it('should initialize with default values', () => {
      const store = useCalculatorStore()

      expect(store.state.currentValue).toBe('0')
      expect(store.state.previousValue).toBe('')
      expect(store.state.operator).toBe(null)
      expect(store.state.isResult).toBe(false)
      expect(store.state.expression).toBe('')
      expect(store.state.numberType).toBe('decimal')
      expect(store.state.precision).toBe(50)
    })
  })

  describe('数値入力 (要件: 1.1, 1.2, 1.3)', () => {
    it('should input single digit number', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      expect(store.state.currentValue).toBe('5')
    })

    it('should input multiple digit numbers', () => {
      const store = useCalculatorStore()

      store.inputNumber('1')
      store.inputNumber('2')
      store.inputNumber('3')
      expect(store.state.currentValue).toBe('123')
    })

    it('should replace initial zero with first digit', () => {
      const store = useCalculatorStore()

      expect(store.state.currentValue).toBe('0')
      store.inputNumber('7')
      expect(store.state.currentValue).toBe('7')
    })

    it('should enforce 15 digit maximum (要件: 1.3)', () => {
      const store = useCalculatorStore()

      // 15桁入力
      for (let i = 0; i < 15; i++) {
        store.inputNumber('9')
      }
      expect(store.state.currentValue).toBe('999999999999999')

      // 16桁目は無視される
      store.inputNumber('9')
      expect(store.state.currentValue).toBe('999999999999999')
    })

    it('should start new calculation after result (要件: 5.3)', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()
      expect(store.state.isResult).toBe(true)

      // 結果表示後に数値入力で新しい計算開始
      store.inputNumber('7')
      expect(store.state.currentValue).toBe('7')
      expect(store.state.isResult).toBe(false)
      expect(store.state.expression).toBe('')
    })
  })

  describe('小数点入力 (要件: 1.2)', () => {
    it('should add decimal point', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputDecimal()
      expect(store.state.currentValue).toBe('5.')
    })

    it('should not add multiple decimal points', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputDecimal()
      store.inputNumber('5')
      store.inputDecimal()
      expect(store.state.currentValue).toBe('5.5')
    })

    it('should start with 0. after result', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()

      store.inputDecimal()
      expect(store.state.currentValue).toBe('0.')
      expect(store.state.isResult).toBe(false)
    })
  })

  describe('演算子入力 (要件: 2.1, 5.1, 5.2)', () => {
    it('should set operator and store first operand', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')

      expect(store.state.operator).toBe('+')
      expect(store.state.previousValue).toBe('5')
      expect(store.state.expression).toBe('5 +')
      expect(store.state.currentValue).toBe('0')
    })

    it('should use result as first operand (要件: 5.2)', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()
      expect(store.state.currentValue).toBe('8')

      // 結果表示後に演算子入力
      store.inputOperator('*')
      expect(store.state.previousValue).toBe('8')
      expect(store.state.operator).toBe('*')
      expect(store.state.expression).toBe('8 *')
      expect(store.state.isResult).toBe(false)
    })

    it('should perform calculation when chaining operations', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.inputOperator('*')

      // 5 + 3 が計算されて8になり、次の演算子が設定される
      // calculate()が呼ばれた後、currentValueは'0'にリセットされる
      expect(store.state.previousValue).toBe('8')
      expect(store.state.operator).toBe('*')
      expect(store.state.currentValue).toBe('0')
      expect(store.state.expression).toBe('8 *')
    })
  })

  describe('計算実行 (要件: 2.2, 2.3, 2.4)', () => {
    it('should perform addition', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()

      expect(store.state.currentValue).toBe('8')
      expect(store.state.isResult).toBe(true)
      expect(store.state.expression).toBe('5 + 3')
    })

    it('should perform subtraction', () => {
      const store = useCalculatorStore()

      store.inputNumber('1')
      store.inputNumber('0')
      store.inputOperator('-')
      store.inputNumber('3')
      store.calculate()

      expect(store.state.currentValue).toBe('7')
      expect(store.state.isResult).toBe(true)
    })

    it('should perform multiplication', () => {
      const store = useCalculatorStore()

      store.inputNumber('4')
      store.inputOperator('*')
      store.inputNumber('5')
      store.calculate()

      expect(store.state.currentValue).toBe('20')
      expect(store.state.isResult).toBe(true)
    })

    it('should perform division', () => {
      const store = useCalculatorStore()

      store.inputNumber('1')
      store.inputNumber('5')
      store.inputOperator('/')
      store.inputNumber('3')
      store.calculate()

      expect(store.state.currentValue).toBe('5')
      expect(store.state.isResult).toBe(true)
    })

    it('should handle division by zero (要件: 2.4)', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('/')
      store.inputNumber('0')
      store.calculate()

      expect(store.state.currentValue).toBe('エラー: ゼロ除算')
      expect(store.state.isResult).toBe(true)
    })

    it('should handle decimal calculations', () => {
      const store = useCalculatorStore()

      store.inputNumber('0')
      store.inputDecimal()
      store.inputNumber('1')
      store.inputOperator('+')
      store.inputNumber('0')
      store.inputDecimal()
      store.inputNumber('2')
      store.calculate()

      expect(store.state.currentValue).toBe('0.3')
      expect(store.state.isResult).toBe(true)
    })

    it('should not calculate without operator', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.calculate()

      expect(store.state.currentValue).toBe('5')
      expect(store.state.isResult).toBe(false)
    })
  })

  describe('クリア機能 (要件: 3.1, 3.2, 3.3)', () => {
    it('should clear all values', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()

      store.clear()

      expect(store.state.currentValue).toBe('0')
      expect(store.state.previousValue).toBe('')
      expect(store.state.operator).toBe(null)
      expect(store.state.isResult).toBe(false)
      expect(store.state.expression).toBe('')
      expect(store.lastResult).toBe(null)
    })

    it('should allow new calculation after clear (要件: 3.3)', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()
      store.clear()

      store.inputNumber('7')
      store.inputOperator('*')
      store.inputNumber('2')
      store.calculate()

      expect(store.state.currentValue).toBe('14')
      expect(store.state.isResult).toBe(true)
    })
  })

  describe('連続計算 (要件: 5.1, 5.2, 5.3)', () => {
    it('should chain multiple operations', () => {
      const store = useCalculatorStore()

      store.inputNumber('2')
      store.inputOperator('+')
      store.inputNumber('3')
      store.calculate()
      expect(store.state.currentValue).toBe('5')

      // 結果から続けて計算
      store.inputOperator('*')
      store.inputNumber('4')
      store.calculate()

      // 5 * 4 = 20
      expect(store.state.currentValue).toBe('20')
    })

    it('should continue from result', () => {
      const store = useCalculatorStore()

      store.inputNumber('5')
      store.inputOperator('+')
      store.inputNumber('5')
      store.calculate()
      expect(store.state.currentValue).toBe('10')

      store.inputOperator('/')
      store.inputNumber('2')
      store.calculate()
      expect(store.state.currentValue).toBe('5')
    })
  })

  describe('高精度計算 (要件: 2.1, 2.2, 2.3)', () => {
    it('should maintain precision for decimal calculations', () => {
      const store = useCalculatorStore()

      store.inputNumber('0')
      store.inputDecimal()
      store.inputNumber('1')
      store.inputOperator('+')
      store.inputNumber('0')
      store.inputDecimal()
      store.inputNumber('2')
      store.calculate()

      expect(store.state.currentValue).toBe('0.3')
      expect(store.lastResult?.decimal.toString()).toBe('0.3')
    })

    it('should store precision number result', () => {
      const store = useCalculatorStore()

      store.inputNumber('1')
      store.inputNumber('0')
      store.inputOperator('/')
      store.inputNumber('3')
      store.calculate()

      expect(store.lastResult).not.toBe(null)
      expect(store.lastResult?.decimal).toBeDefined()
      expect(store.lastResult?.fraction).toBeDefined()
      expect(store.lastResult?.bigint).toBeDefined()
    })
  })
})
