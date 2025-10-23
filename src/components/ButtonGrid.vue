<script setup lang="ts">
import type { Operator } from '@/types/calculator'
import CalculatorButton from './CalculatorButton.vue'

interface Emits {
  (e: 'numberClick', value: string): void
  (e: 'operatorClick', operator: Operator): void
  (e: 'equalsClick'): void
  (e: 'clearClick'): void
  (e: 'decimalClick'): void
}

const emit = defineEmits<Emits>()

const handleNumberClick = (value: string) => {
  emit('numberClick', value)
}

const handleOperatorClick = (operator: string) => {
  emit('operatorClick', operator as Operator)
}

const handleEqualsClick = () => {
  emit('equalsClick')
}

const handleClearClick = () => {
  emit('clearClick')
}

const handleDecimalClick = () => {
  emit('decimalClick')
}
</script>

<template>
  <div class="button-grid">
    <!-- 数字ボタン: 3×4グリッド (要件: 4.1) -->
    <div class="button-grid__numbers">
      <CalculatorButton
        value="7"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="8"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="9"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="4"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="5"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="6"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="1"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="2"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="3"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="0"
        type="number"
        @click="handleNumberClick"
      />
      <CalculatorButton
        value="."
        type="function"
        @click="handleDecimalClick"
      />
      <CalculatorButton
        value="="
        type="function"
        variant="primary"
        @click="handleEqualsClick"
      />
    </div>

    <!-- 演算子ボタン: 右側に配置 (要件: 4.2) -->
    <div class="button-grid__operators">
      <CalculatorButton
        value="÷"
        type="operator"
        @click="() => handleOperatorClick('/')"
      />
      <CalculatorButton
        value="×"
        type="operator"
        @click="() => handleOperatorClick('*')"
      />
      <CalculatorButton
        value="-"
        type="operator"
        @click="() => handleOperatorClick('-')"
      />
      <CalculatorButton
        value="+"
        type="operator"
        @click="() => handleOperatorClick('+')"
      />
    </div>

    <!-- クリアボタン (要件: 4.3) -->
    <div class="button-grid__clear">
      <CalculatorButton
        value="C"
        type="function"
        variant="danger"
        @click="handleClearClick"
      />
    </div>
  </div>
</template>

<style scoped>
/* 要件: 4.1, 4.2, 4.3 - ボタングリッドレイアウト */
.button-grid {
  display: grid;
  grid-template-columns: 3fr 1fr;
  grid-template-rows: auto 1fr;
  gap: var(--spacing-sm);
  width: 100%;
}

/* 数字ボタングリッド: 3×4レイアウト (要件: 4.1) */
.button-grid__numbers {
  grid-column: 1;
  grid-row: 2;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
}

/* 演算子ボタン: 右側に配置 (要件: 4.2) */
.button-grid__operators {
  grid-column: 2;
  grid-row: 2;
  display: grid;
  grid-template-rows: repeat(4, 1fr);
  gap: var(--spacing-sm);
}

/* クリアボタン: 上部に配置 (要件: 4.3) */
.button-grid__clear {
  grid-column: 1 / -1;
  grid-row: 1;
}

/* レスポンシブデザイン (要件: 6.9) */
/* モバイル */
@media (max-width: 768px) {
  .button-grid {
    gap: 0.375rem;
  }

  .button-grid__numbers {
    gap: 0.375rem;
  }

  .button-grid__operators {
    gap: 0.375rem;
  }
}

/* デスクトップ */
@media (min-width: 1024px) {
  .button-grid {
    gap: var(--spacing-md);
  }

  .button-grid__numbers {
    gap: var(--spacing-md);
  }

  .button-grid__operators {
    gap: var(--spacing-md);
  }
}
</style>
