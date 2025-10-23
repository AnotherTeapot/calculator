import { defineStore } from 'pinia'
import { computed, readonly, ref } from 'vue'
import type { CalculatorState, Operator, PrecisionNumber } from '@/types/calculator'
import { CalculationError, PrecisionCalculator } from '@/utils/calculations'
import { exceedsMaxDigits, hasDecimalPoint } from '@/utils/precision'

export const useCalculatorStore = defineStore('calculator', () => {
  const state = ref<CalculatorState>({
    currentValue: '0',
    previousValue: '',
    operator: null,
    isResult: false,
    expression: '',
    numberType: 'decimal',
    precision: 50,
  })

  const calculator = new PrecisionCalculator(state.value.precision)
  const lastResult = ref<PrecisionNumber | null>(null)

  /**
   * 数値ボタンの入力処理
   * 要件: 1.1, 1.2, 1.3
   */
  const inputNumber = (value: string) => {
    // 結果表示中の場合は新しい計算を開始
    if (state.value.isResult) {
      state.value.currentValue = value
      state.value.isResult = false
      state.value.expression = ''
      state.value.previousValue = ''
      state.value.operator = null
      return
    }

    // 初期値が0の場合は置き換え
    if (state.value.currentValue === '0') {
      state.value.currentValue = value
      return
    }

    // 最大15桁チェック (要件: 1.3)
    const newValue = state.value.currentValue + value
    if (exceedsMaxDigits(newValue, 15)) {
      return
    }

    state.value.currentValue = newValue
  }

  /**
   * 小数点ボタンの入力処理
   * 要件: 1.2
   */
  const inputDecimal = () => {
    // 結果表示中の場合は新しい計算を開始
    if (state.value.isResult) {
      state.value.currentValue = '0.'
      state.value.isResult = false
      state.value.expression = ''
      state.value.previousValue = ''
      state.value.operator = null
      return
    }

    // すでに小数点が含まれている場合は何もしない
    if (hasDecimalPoint(state.value.currentValue)) {
      return
    }

    state.value.currentValue += '.'
  }

  /**
   * 演算子ボタンの入力処理
   * 要件: 2.1, 5.1, 5.2
   */
  const inputOperator = (operator: Operator) => {
    // 結果表示中の場合は結果を第一オペランドとして使用 (要件: 5.2)
    if (state.value.isResult) {
      state.value.previousValue = state.value.currentValue
      state.value.operator = operator
      state.value.expression = `${state.value.currentValue} ${operator}`
      state.value.isResult = false
      state.value.currentValue = '0'
      return
    }

    // すでに演算子が設定されている場合は計算を実行してから新しい演算子を設定
    if (state.value.operator && state.value.previousValue && state.value.currentValue !== '0') {
      calculate()
      state.value.previousValue = state.value.currentValue
      state.value.operator = operator
      state.value.expression = `${state.value.currentValue} ${operator}`
      state.value.currentValue = '0'
      return
    }

    // 初回の演算子入力
    state.value.previousValue = state.value.currentValue
    state.value.operator = operator
    state.value.expression = `${state.value.currentValue} ${operator}`
    state.value.currentValue = '0'
  }

  /**
   * 計算実行処理
   * 要件: 2.2, 2.3, 2.4
   */
  const calculate = () => {
    if (!(state.value.operator && state.value.previousValue)) {
      return
    }

    try {
      // 高精度計算の実行 (要件: 2.3)
      const result = calculator.performCalculation(
        state.value.previousValue,
        state.value.currentValue,
        state.value.operator,
        state.value.numberType
      )

      lastResult.value = result

      // 式の更新
      state.value.expression = `${state.value.previousValue} ${state.value.operator} ${state.value.currentValue}`

      // 結果の表示 (要件: 2.2)
      state.value.currentValue = result.display
      state.value.isResult = true
      state.value.previousValue = ''
      state.value.operator = null
    } catch (error) {
      // エラーハンドリング (要件: 2.4)
      if (error instanceof CalculationError) {
        if (error.type === 'DIVISION_BY_ZERO') {
          state.value.currentValue = 'エラー: ゼロ除算'
        } else if (error.type === 'OVERFLOW') {
          state.value.currentValue = 'エラー: オーバーフロー'
        } else {
          state.value.currentValue = 'エラー: 無効な入力'
        }
      } else {
        state.value.currentValue = 'エラー'
      }

      state.value.isResult = true
      state.value.previousValue = ''
      state.value.operator = null
    }
  }

  /**
   * クリア処理
   * 要件: 3.1, 3.2, 3.3
   */
  const clear = () => {
    state.value.currentValue = '0'
    state.value.previousValue = ''
    state.value.operator = null
    state.value.isResult = false
    state.value.expression = ''
    lastResult.value = null
  }

  return {
    state: readonly(state),
    lastResult: computed(() => lastResult.value),
    inputNumber,
    inputOperator,
    calculate,
    clear,
    inputDecimal,
  }
})
