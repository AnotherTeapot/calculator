<template>
  <div class="history">
    <div class="history-header">
      <h2 class="history-title">履歴</h2>
      <div class="history-actions">
        <button
          v-if="!isEmpty"
          class="action-button"
          :class="{ active: hasSelection }"
          @click="handleSelectAll"
          :aria-label="isAllSelected ? 'すべての選択を解除' : 'すべて選択'"
        >
          {{ isAllSelected ? '選択解除' : 'すべて選択' }}
        </button>
        <button
          v-if="hasSelection"
          class="action-button share-button"
          @click="handleShare"
          :disabled="isSharing"
          :aria-label="'選択した項目を共有'"
        >
          {{ isSharing ? '共有中...' : '共有' }}
        </button>
        <button
          v-if="hasSelection"
          class="action-button delete-button"
          @click="handleDeleteSelected"
          :aria-label="'選択した項目を削除'"
        >
          削除
        </button>
        <button
          v-if="!isEmpty && !hasSelection"
          class="action-button clear-button"
          @click="handleClearAll"
          :aria-label="'すべての履歴を削除'"
        >
          すべて削除
        </button>
      </div>
    </div>

    <div v-if="isEmpty" class="history-empty">
      <p>履歴がありません</p>
    </div>

    <div v-else class="history-list" role="list">
      <div
        v-for="item in items"
        :key="item.id"
        class="history-item"
        :class="{ selected: isItemSelected(item.id) }"
        @click="handleItemClick(item.id)"
        role="listitem"
        :aria-selected="isItemSelected(item.id)"
        tabindex="0"
        @keydown.enter="handleItemClick(item.id)"
        @keydown.space.prevent="handleItemClick(item.id)"
      >
        <div class="history-item-content">
          <div class="history-item-expression">{{ item.expression }}</div>
          <div class="history-item-result">= {{ item.result }}</div>
        </div>
        <div class="history-item-timestamp">
          {{ formatTimestamp(item.timestamp) }}
        </div>
      </div>
    </div>

    <div v-if="lastError" class="history-error" role="alert">
      {{ lastError }}
      <button class="error-close" @click="clearError" aria-label="エラーを閉じる">
        ×
      </button>
    </div>

    <div v-if="shareSuccess" class="history-success" role="status">
      {{ shareSuccessMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useHistory } from '@/composables/useHistory'
import { useShare } from '@/composables/useShare'

/**
 * History コンポーネント
 * 要件: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4
 *
 * 履歴表示、選択機能、削除・共有ボタンを提供
 */

// 履歴管理 (要件: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4)
const {
  items,
  isEmpty,
  hasSelection,
  isAllSelected,
  selectedItems,
  toggleItemSelection,
  selectAllItems,
  clearSelection,
  deleteSelectedItems,
  clearAll,
  isItemSelected,
} = useHistory()

// 共有機能 (要件: 9.1, 9.2, 9.3, 9.4)
const { isSharing, lastError, shareItems, clearError } = useShare()

// 共有成功メッセージ
const shareSuccess = ref(false)
const shareSuccessMessage = ref('')

/**
 * 履歴項目をクリックしたときの処理
 * 要件: 8.1, 8.2 - 履歴項目の選択/選択解除
 */
const handleItemClick = (id: string) => {
  toggleItemSelection(id)
}

/**
 * すべて選択/選択解除ボタンをクリックしたときの処理
 * 要件: 8.2 - 複数選択機能
 */
const handleSelectAll = () => {
  if (isAllSelected.value) {
    clearSelection()
  } else {
    selectAllItems()
  }
}

/**
 * 選択した項目を削除
 * 要件: 8.3 - 選択された履歴項目の削除
 */
const handleDeleteSelected = () => {
  if (hasSelection.value) {
    deleteSelectedItems()
  }
}

/**
 * すべての履歴を削除
 * 要件: 8.4 - 全履歴の一括削除
 */
const handleClearAll = () => {
  if (confirm('すべての履歴を削除しますか？')) {
    clearAll()
  }
}

/**
 * 選択した項目を共有
 * 要件: 9.1, 9.2, 9.3, 9.4 - 履歴項目の共有
 */
const handleShare = async () => {
  if (!hasSelection.value) {
    return
  }

  const success = await shareItems(selectedItems.value)

  if (success) {
    // 共有成功メッセージを表示
    shareSuccess.value = true
    shareSuccessMessage.value = 'クリップボードにコピーしました'

    // 3秒後にメッセージを非表示
    setTimeout(() => {
      shareSuccess.value = false
    }, 3000)

    // 選択を解除
    clearSelection()
  }
}

/**
 * タイムスタンプをフォーマット
 * 要件: 7.3 - 計算式と結果の表示
 */
const formatTimestamp = (timestamp: Date): string => {
  const now = new Date()
  const diff = now.getTime() - timestamp.getTime()

  // 1分未満
  if (diff < 60000) {
    return 'たった今'
  }

  // 1時間未満
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000)
    return `${minutes}分前`
  }

  // 24時間未満
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000)
    return `${hours}時間前`
  }

  // それ以上
  const year = timestamp.getFullYear()
  const month = String(timestamp.getMonth() + 1).padStart(2, '0')
  const day = String(timestamp.getDate()).padStart(2, '0')
  const hours = String(timestamp.getHours()).padStart(2, '0')
  const minutes = String(timestamp.getMinutes()).padStart(2, '0')

  return `${year}/${month}/${day} ${hours}:${minutes}`
}

// エラーメッセージを自動的にクリア
watch(lastError, error => {
  if (error) {
    setTimeout(() => {
      clearError()
    }, 5000)
  }
})
</script>

<style scoped>
/* 要件: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4 */
.history {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.history-header {
  padding: var(--spacing-md);
  background-color: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.history-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.history-actions {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.action-button {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.action-button:hover {
  background-color: var(--color-bg-secondary);
}

.action-button:active {
  transform: scale(0.98);
}

.action-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-button.active {
  background-color: var(--color-accent);
  color: white;
  border-color: var(--color-accent);
}

.share-button {
  background-color: var(--color-success);
  color: white;
  border-color: var(--color-success);
}

.share-button:hover:not(:disabled) {
  background-color: var(--color-success-dark);
}

.delete-button {
  background-color: var(--color-danger);
  color: white;
  border-color: var(--color-danger);
}

.delete-button:hover {
  background-color: var(--color-danger-dark);
}

.clear-button {
  background-color: var(--color-warning);
  color: white;
  border-color: var(--color-warning);
}

.clear-button:hover {
  background-color: var(--color-warning-dark);
}

.history-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  color: var(--color-text-tertiary);
  font-size: 1rem;
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-sm);
}

.history-item {
  background-color: var(--color-bg-primary);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  cursor: pointer;
  transition: all var(--transition-normal);
  user-select: none;
}

.history-item:hover {
  background-color: var(--color-bg-secondary);
  border-color: var(--color-border);
}

.history-item:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.history-item.selected {
  background-color: #e3f2fd;
  border-color: var(--color-accent);
}

.history-item-content {
  margin-bottom: var(--spacing-sm);
}

.history-item-expression {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}

.history-item-result {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.history-item-timestamp {
  font-size: 0.75rem;
  color: var(--color-text-tertiary);
}

.history-error {
  position: fixed;
  bottom: var(--spacing-md);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-danger);
  color: white;
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  z-index: 1000;
  animation: slideUp var(--transition-slow) ease-out;
}

.history-success {
  position: fixed;
  bottom: var(--spacing-md);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-success);
  color: white;
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  animation: slideUp var(--transition-slow) ease-out;
}

.error-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(var(--spacing-md));
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

/* レスポンシブデザイン (要件: 6.9) */
/* モバイル */
@media (max-width: 768px) {
  .history-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .history-actions {
    justify-content: stretch;
  }
  
  .action-button {
    flex: 1;
  }
  
  .history-item {
    padding: 0.75rem;
  }
  
  .history-item-expression {
    font-size: 0.8125rem;
  }
  
  .history-item-result {
    font-size: 1rem;
  }
}

/* アクセシビリティ: アニメーション削減 */
@media (prefers-reduced-motion: reduce) {
  .history-item {
    transition: none;
  }

  .action-button {
    transition: none;
  }

  .action-button:active {
    transform: none;
  }

  .history-error,
  .history-success {
    animation: none;
  }
}

/* ダークモード対応 */
@media (prefers-color-scheme: dark) {
  .history-item.selected {
    background-color: rgba(74, 144, 226, 0.2);
  }
}
</style>
