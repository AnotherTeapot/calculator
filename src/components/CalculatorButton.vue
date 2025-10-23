<script setup lang="ts">
interface Props {
  value: string
  type: 'number' | 'operator' | 'function'
  variant?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
}

type Emits = (e: 'click', value: string) => void

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
})

const emit = defineEmits<Emits>()

const handleClick = () => {
  if (!props.disabled) {
    emit('click', props.value)
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if ((event.key === 'Enter' || event.key === ' ') && !props.disabled) {
    event.preventDefault()
    emit('click', props.value)
  }
}
</script>

<template>
  <button
    :class="[
      'calculator-button',
      `calculator-button--${type}`,
      `calculator-button--${variant}`,
      { 'calculator-button--disabled': disabled }
    ]"
    :disabled="disabled"
    :aria-label="value"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    {{ value }}
  </button>
</template>

<style scoped>
/* 要件: 4.4, 6.9 - ボタンスタイルとアクセシビリティ */
.calculator-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-md);
  font-size: 1.25rem;
  font-weight: 500;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  user-select: none;
  min-height: 60px;
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.calculator-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.calculator-button:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}

.calculator-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* タイプバリアント */
.calculator-button--number {
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-border);
}

.calculator-button--number:hover:not(:disabled) {
  background-color: var(--color-bg-secondary);
}

.calculator-button--operator {
  background-color: var(--color-accent);
  color: white;
  font-weight: 600;
}

.calculator-button--operator:hover:not(:disabled) {
  background-color: var(--color-accent-dark);
}

.calculator-button--function {
  background-color: var(--color-bg-secondary);
  color: var(--color-text-secondary);
}

.calculator-button--function:hover:not(:disabled) {
  background-color: var(--color-bg-tertiary);
}

/* カラーバリアント */
.calculator-button--secondary {
  background-color: var(--color-border);
  color: var(--color-text-secondary);
}

.calculator-button--danger {
  background-color: var(--color-danger);
  color: white;
  font-weight: 600;
}

.calculator-button--danger:hover:not(:disabled) {
  background-color: var(--color-danger-dark);
}

/* 無効状態 */
.calculator-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* レスポンシブデザイン (要件: 6.9) */
/* モバイル */
@media (max-width: 768px) {
  .calculator-button {
    padding: 0.75rem;
    font-size: 1.1rem;
    min-height: 50px;
  }
}

/* デスクトップ */
@media (min-width: 1024px) {
  .calculator-button {
    padding: 1.25rem;
    font-size: 1.5rem;
    min-height: 70px;
  }
}

/* アクセシビリティ: タッチターゲットサイズ */
@media (pointer: coarse) {
  .calculator-button {
    min-height: 48px;
    min-width: 48px;
  }
}

/* アクセシビリティ: アニメーション削減 */
@media (prefers-reduced-motion: reduce) {
  .calculator-button {
    transition: none;
  }

  .calculator-button:hover:not(:disabled),
  .calculator-button:active:not(:disabled) {
    transform: none;
  }
}
</style>
