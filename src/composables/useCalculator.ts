import { computed } from 'vue'
import { useCalculatorStore } from '@/stores/calculator'
import { formatNumber } from '@/utils/precision'

/**
 * 電卓ロジックコンポーザブル
 * 要件: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4
 *
 * 電卓ストアをラップし、コンポーネントで使いやすいインターフェースを提供
 */
export const useCalculator = () => {
  const calculatorStore = useCalculatorStore()

  /**
   * フォーマット済み表示値
   * 要件: 1.1, 1.4 - 数値を適切にフォーマットして表示
   */
  const formattedDisplay = computed(() => {
    const value = calculatorStore.state.currentValue

    // エラーメッセージの場合はそのまま表示
    if (value.startsWith('エラー')) {
      return value
    }

    // 入力中（小数点で終わる場合など）はそのまま表示
    if (value.endsWith('.') || value === '0') {
      return value
    }

    // 数値をフォーマット
    return formatNumber(value)
  })

  /**
   * 現在の式の表示
   * 要件: 1.4 - 計算式を表示
   */
  const expressionDisplay = computed(() => {
    return calculatorStore.state.expression
  })

  /**
   * 結果表示中かどうか
   * 要件: 2.2 - 計算結果の表示状態を管理
   */
  const isResult = computed(() => {
    return calculatorStore.state.isResult
  })

  /**
   * 現在の演算子
   * 要件: 2.1 - 選択された演算子を表示
   */
  const currentOperator = computed(() => {
    return calculatorStore.state.operator
  })

  /**
   * 数値入力
   * 要件: 1.1 - 数字ボタンの入力処理
   */
  const inputNumber = (value: string) => {
    calculatorStore.inputNumber(value)
  }

  /**
   * 小数点入力
   * 要件: 1.2 - 小数点ボタンの入力処理
   */
  const inputDecimal = () => {
    calculatorStore.inputDecimal()
  }

  /**
   * 演算子入力
   * 要件: 2.1 - 演算子ボタンの入力処理
   */
  const inputOperator = (operator: '+' | '-' | '*' | '/') => {
    calculatorStore.inputOperator(operator)
  }

  /**
   * 計算実行
   * 要件: 2.2, 2.3, 2.4 - 計算の実行とエラーハンドリング
   */
  const calculate = () => {
    calculatorStore.calculate()
  }

  /**
   * クリア
   * 要件: 3.1, 3.2, 3.3 - 入力と計算のリセット
   */
  const clear = () => {
    calculatorStore.clear()
  }

  /**
   * 最後の計算結果
   */
  const lastResult = computed(() => {
    return calculatorStore.lastResult
  })

  return {
    // 算出プロパティ
    formattedDisplay,
    expressionDisplay,
    isResult,
    currentOperator,
    lastResult,

    // アクション
    inputNumber,
    inputDecimal,
    inputOperator,
    calculate,
    clear,
  }
}
