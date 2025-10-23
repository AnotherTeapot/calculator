<script setup lang="ts">
import { computed } from 'vue'
import { useCalculator } from '@/composables/useCalculator'
import type { Operator } from '@/types/calculator'
import ButtonGrid from './ButtonGrid.vue'
import Display from './Display.vue'

/**
 * Calculator メインコンポーネント
 * 要件: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4
 *
 * 電卓の全機能を統合し、ユーザーインターフェースを提供
 */

const {
  formattedDisplay,
  expressionDisplay,
  isResult,
  lastResult,
  inputNumber,
  inputDecimal,
  inputOperator,
  calculate,
  clear,
} = useCalculator()

// エラー状態の検出
const errorMessage = computed(() => {
  if (formattedDisplay.value.startsWith('エラー')) {
    return formattedDisplay.value
  }
  return undefined
})

// 表示用の現在値（エラーでない場合）
const displayValue = computed(() => {
  if (errorMessage.value) {
    return '0'
  }
  return formattedDisplay.value
})

/**
 * 数値ボタンクリックハンドラ
 * 要件: 1.1 - 数字ボタンの入力処理
 */
const handleNumberClick = (value: string) => {
  inputNumber(value)
}

/**
 * 演算子ボタンクリックハンドラ
 * 要件: 2.1 - 演算子ボタンの入力処理
 */
const handleOperatorClick = (operator: Operator) => {
  inputOperator(operator)
}

/**
 * イコールボタンクリックハンドラ
 * 要件: 2.2 - 計算実行
 */
const handleEqualsClick = () => {
  calculate()
}

/**
 * クリアボタンクリックハンドラ
 * 要件: 3.1, 3.2, 3.3 - 入力と計算のリセット
 */
const handleClearClick = () => {
  clear()
}

/**
 * 小数点ボタンクリックハンドラ
 * 要件: 1.2 - 小数点の入力処理
 */
const handleDecimalClick = () => {
  inputDecimal()
}
</script>

<template>
  <div class="calculator">
    <!-- 表示画面 (要件: 4.3 - 上部に配置) -->
    <Display
      :current-value="displayValue"
      :expression="expressionDisplay"
      :is-result="isResult"
      :number-type="'decimal'"
      :precision-number="lastResult || undefined"
      :error="errorMessage"
    />

    <!-- ボタングリッド (要件: 4.1, 4.2, 4.3, 4.4) -->
    <ButtonGrid
      @number-click="handleNumberClick"
      @operator-click="handleOperatorClick"
      @equals-click="handleEqualsClick"
      @clear-click="handleClearClick"
      @decimal-click="handleDecimalClick"
    />
  </div>
</template>

<style scoped>
/* 要件: 4.1, 4.2, 4.3, 4.4, 6.9 - レイアウトとレスポンシブデザイン */
.calculator {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: var(--spacing-lg);
  background-color: var(--color-bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  transition: box-shadow var(--transition-normal);
}

.calculator:hover {
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

/* レスポンシブデザイン (要件: 6.9) */
/* モバイル: 320px - 768px */
@media (max-width: 768px) {
  .calculator {
    max-width: 100%;
    padding: var(--spacing-md);
    gap: 0.75rem;
    border-radius: var(--radius-lg);
  }
}

/* タブレット: 768px - 1024px */
@media (min-width: 768px) and (max-width: 1023px) {
  .calculator {
    max-width: 450px;
  }
}

/* デスクトップ: 1024px以上 */
@media (min-width: 1024px) {
  .calculator {
    max-width: 500px;
    padding: var(--spacing-xl);
    gap: var(--spacing-lg);
  }
}

/* アクセシビリティ: 高コントラストモード */
@media (prefers-contrast: high) {
  .calculator {
    border: 2px solid var(--color-text-primary);
  }
}

/* アクセシビリティ: ダークモード対応 */
@media (prefers-color-scheme: dark) {
  .calculator {
    background-color: var(--color-bg-primary);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  }

  .calculator:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6);
  }
}
</style>
