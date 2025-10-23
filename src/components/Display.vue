<script setup lang="ts">
import { computed } from 'vue'
import type { NumberType, PrecisionNumber } from '@/types/calculator'

interface Props {
  currentValue: string
  expression: string
  isResult: boolean
  numberType: NumberType
  precisionNumber?: PrecisionNumber
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  currentValue: '0',
  expression: '',
  isResult: false,
  numberType: 'decimal',
})

const formattedValue = computed(() => {
  if (props.error) {
    return props.error
  }

  const value = props.currentValue

  // Handle empty or invalid values
  if (!value || value === '') {
    return '0'
  }

  // For very long numbers, truncate with ellipsis
  if (value.length > 15) {
    return `${value.substring(0, 15)}...`
  }

  // Format number with locale-specific formatting
  try {
    const numValue = Number.parseFloat(value)
    if (!Number.isNaN(numValue)) {
      return new Intl.NumberFormat('ja-JP', {
        maximumFractionDigits: 10,
        useGrouping: true,
      }).format(numValue)
    }
  } catch (e) {
    // If formatting fails, return original value
  }

  return value
})

const displayExpression = computed(() => {
  if (!props.expression) {
    return ''
  }

  // Truncate long expressions
  if (props.expression.length > 30) {
    return `...${props.expression.substring(props.expression.length - 27)}`
  }

  return props.expression
})

const numberTypeLabel = computed(() => {
  const labels: Record<NumberType, string> = {
    decimal: '小数',
    fraction: '分数',
    bigint: '整数',
  }
  return labels[props.numberType]
})

const hasError = computed(() => !!props.error)
</script>

<template>
  <div class="display">
    <div class="display__header">
      <div class="display__expression" :title="expression">
        {{ displayExpression }}
      </div>
      <div class="display__type">
        {{ numberTypeLabel }}
      </div>
    </div>
    <div 
      :class="[
        'display__value',
        { 'display__value--result': isResult },
        { 'display__value--error': hasError }
      ]"
      :title="currentValue"
    >
      {{ formattedValue }}
    </div>
  </div>
</template>

<style scoped>
/* 要件: 1.1, 1.2, 1.4, 2.4, 6.9 - 表示画面のスタイリング */
.display {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  color: white;
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.display__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
  min-height: 24px;
}

.display__expression {
  font-size: 0.875rem;
  opacity: 0.9;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  margin-right: var(--spacing-md);
}

.display__type {
  font-size: 0.75rem;
  opacity: 0.8;
  background-color: rgba(255, 255, 255, 0.2);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

.display__value {
  font-size: 2.5rem;
  font-weight: 600;
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: all var(--transition-normal);
  line-height: 1.2;
}

.display__value--result {
  color: #ffd700;
  animation: resultPulse var(--transition-slow);
}

.display__value--error {
  color: #ff6b6b;
  font-size: 1.5rem;
}

@keyframes resultPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* レスポンシブデザイン (要件: 6.9) */
/* モバイル */
@media (max-width: 768px) {
  .display {
    padding: var(--spacing-md);
    min-height: 100px;
  }

  .display__value {
    font-size: 2rem;
  }

  .display__value--error {
    font-size: 1.25rem;
  }

  .display__expression {
    font-size: 0.75rem;
  }

  .display__type {
    font-size: 0.625rem;
  }
}

/* デスクトップ */
@media (min-width: 1024px) {
  .display {
    padding: var(--spacing-xl);
    min-height: 140px;
  }

  .display__value {
    font-size: 3rem;
  }

  .display__value--error {
    font-size: 1.75rem;
  }

  .display__expression {
    font-size: 1rem;
  }

  .display__type {
    font-size: 0.875rem;
  }
}

/* アクセシビリティ: 高コントラストモード */
@media (prefers-contrast: high) {
  .display {
    border: 2px solid white;
  }

  .display__type {
    background-color: rgba(255, 255, 255, 0.3);
  }
}

/* アクセシビリティ: アニメーション削減 */
@media (prefers-reduced-motion: reduce) {
  .display__value--result {
    animation: none;
  }

  .display__value {
    transition: none;
  }
}
</style>
