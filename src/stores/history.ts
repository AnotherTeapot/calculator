import { defineStore } from 'pinia'
import { readonly, ref, watch } from 'vue'
import type { HistoryItem, HistoryState } from '@/types/calculator'

const STORAGE_KEY = 'calculator-history'

/**
 * ローカルストレージから履歴を読み込む
 */
function loadHistoryFromStorage(): HistoryItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    // Date オブジェクトを復元
    return parsed.map((item: HistoryItem) => ({
      ...item,
      timestamp: new Date(item.timestamp),
    }))
  } catch {
    return []
  }
}

/**
 * ローカルストレージに履歴を保存
 */
function saveHistoryToStorage(items: HistoryItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.error('履歴の保存に失敗しました:', error)
  }
}

export const useHistoryStore = defineStore('history', () => {
  const state = ref<HistoryState>({
    items: loadHistoryFromStorage(),
    selectedItems: [],
    maxItems: 100,
  })

  // ローカルストレージとの連携 (要件: 8.1, 8.2, 8.3, 8.4)
  watch(
    () => state.value.items,
    newItems => {
      saveHistoryToStorage(newItems)
    },
    { deep: true }
  )

  /**
   * 履歴項目を追加
   * 要件: 7.1, 7.2, 7.4
   */
  const addItem = (expression: string, result: string) => {
    const newItem: HistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      expression,
      result,
      timestamp: new Date(),
    }

    // 最新が上になるように先頭に追加 (要件: 7.2)
    state.value.items.unshift(newItem)

    // 最大100件を超えた場合は古いものを削除 (要件: 7.4)
    if (state.value.items.length > state.value.maxItems) {
      state.value.items = state.value.items.slice(0, state.value.maxItems)
    }
  }

  /**
   * 指定されたIDの履歴項目を削除
   * 要件: 8.3
   */
  const deleteItems = (ids: string[]) => {
    state.value.items = state.value.items.filter(item => !ids.includes(item.id))
    // 削除された項目が選択されていた場合は選択を解除
    state.value.selectedItems = state.value.selectedItems.filter(id => !ids.includes(id))
  }

  /**
   * 履歴項目を選択/選択解除
   * 要件: 8.1, 8.2
   */
  const selectItems = (ids: string[]) => {
    state.value.selectedItems = ids
  }

  /**
   * 履歴項目の選択状態をトグル
   * 要件: 8.1, 8.2
   */
  const toggleItemSelection = (id: string) => {
    const index = state.value.selectedItems.indexOf(id)
    if (index === -1) {
      // 選択されていない場合は追加 (要件: 8.2 - 複数選択)
      state.value.selectedItems.push(id)
    } else {
      // 選択されている場合は削除
      state.value.selectedItems.splice(index, 1)
    }
  }

  /**
   * すべての履歴項目を選択
   * 要件: 8.2
   */
  const selectAllItems = () => {
    state.value.selectedItems = state.value.items.map(item => item.id)
  }

  /**
   * すべての選択を解除
   * 要件: 8.1
   */
  const clearSelection = () => {
    state.value.selectedItems = []
  }

  /**
   * 全履歴を削除
   * 要件: 8.4
   */
  const clearAll = () => {
    state.value.items = []
    state.value.selectedItems = []
  }

  /**
   * 選択された履歴項目を取得
   */
  const getSelectedItems = (): HistoryItem[] => {
    return state.value.items.filter(item => state.value.selectedItems.includes(item.id))
  }

  return {
    state: readonly(state),
    addItem,
    deleteItems,
    selectItems,
    toggleItemSelection,
    selectAllItems,
    clearSelection,
    clearAll,
    getSelectedItems,
  }
})
