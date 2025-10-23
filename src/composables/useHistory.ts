import { computed } from 'vue'
import { useHistoryStore } from '@/stores/history'
import type { HistoryItem } from '@/types/calculator'

/**
 * 履歴管理コンポーザブル
 * 要件: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2, 8.3, 8.4
 *
 * 履歴ストアをラップし、コンポーネントで使いやすいインターフェースを提供
 */
export const useHistory = () => {
  const historyStore = useHistoryStore()

  /**
   * 履歴項目リスト
   * 要件: 7.1, 7.2 - 履歴の保存と時系列順表示
   */
  const items = computed(() => {
    return historyStore.state.items
  })

  /**
   * 選択された履歴項目のIDリスト
   * 要件: 8.1, 8.2 - 履歴項目の選択管理
   */
  const selectedItemIds = computed(() => {
    return historyStore.state.selectedItems
  })

  /**
   * 選択された履歴項目
   * 要件: 8.1, 8.2 - 選択された項目の取得
   */
  const selectedItems = computed(() => {
    return historyStore.getSelectedItems()
  })

  /**
   * 履歴が空かどうか
   * 要件: 7.1 - 履歴の有無を判定
   */
  const isEmpty = computed(() => {
    return historyStore.state.items.length === 0
  })

  /**
   * 選択項目があるかどうか
   * 要件: 8.1 - 選択状態の判定
   */
  const hasSelection = computed(() => {
    return historyStore.state.selectedItems.length > 0
  })

  /**
   * 全項目が選択されているかどうか
   * 要件: 8.2 - 全選択状態の判定
   */
  const isAllSelected = computed(() => {
    return (
      historyStore.state.items.length > 0 &&
      historyStore.state.items.length === historyStore.state.selectedItems.length
    )
  })

  /**
   * 履歴項目数
   * 要件: 7.4 - 最大100件の管理
   */
  const itemCount = computed(() => {
    return historyStore.state.items.length
  })

  /**
   * 履歴項目を追加
   * 要件: 7.1, 7.2, 7.4 - 履歴の追加と最大件数管理
   */
  const addItem = (expression: string, result: string) => {
    historyStore.addItem(expression, result)
  }

  /**
   * 指定された履歴項目を削除
   * 要件: 8.3 - 選択された履歴項目の削除
   */
  const deleteItems = (ids: string[]) => {
    historyStore.deleteItems(ids)
  }

  /**
   * 選択された履歴項目を削除
   * 要件: 8.3 - 選択された履歴項目の削除
   */
  const deleteSelectedItems = () => {
    const ids = [...historyStore.state.selectedItems]
    if (ids.length > 0) {
      historyStore.deleteItems(ids)
    }
  }

  /**
   * 履歴項目を選択
   * 要件: 8.1 - 履歴項目の選択
   */
  const selectItems = (ids: string[]) => {
    historyStore.selectItems(ids)
  }

  /**
   * 履歴項目の選択状態をトグル
   * 要件: 8.1, 8.2 - 履歴項目の選択/選択解除
   */
  const toggleItemSelection = (id: string) => {
    historyStore.toggleItemSelection(id)
  }

  /**
   * すべての履歴項目を選択
   * 要件: 8.2 - 複数選択機能
   */
  const selectAllItems = () => {
    historyStore.selectAllItems()
  }

  /**
   * すべての選択を解除
   * 要件: 8.1 - 選択解除
   */
  const clearSelection = () => {
    historyStore.clearSelection()
  }

  /**
   * 全履歴を削除
   * 要件: 8.4 - 全履歴の一括削除
   */
  const clearAll = () => {
    historyStore.clearAll()
  }

  /**
   * 指定されたIDの項目が選択されているかどうか
   * 要件: 8.1 - 選択状態の確認
   */
  const isItemSelected = (id: string): boolean => {
    return historyStore.state.selectedItems.includes(id)
  }

  /**
   * 履歴項目をフォーマットされたテキストに変換
   * 要件: 7.3 - 計算式と結果の表示
   */
  const formatHistoryItem = (item: HistoryItem): string => {
    return `${item.expression} = ${item.result}`
  }

  /**
   * 複数の履歴項目をフォーマットされたテキストに変換
   * 要件: 7.3 - 計算式と結果の表示
   */
  const formatHistoryItems = (items: HistoryItem[]): string => {
    return items.map(formatHistoryItem).join('\n')
  }

  return {
    // 算出プロパティ
    items,
    selectedItemIds,
    selectedItems,
    isEmpty,
    hasSelection,
    isAllSelected,
    itemCount,

    // アクション
    addItem,
    deleteItems,
    deleteSelectedItems,
    selectItems,
    toggleItemSelection,
    selectAllItems,
    clearSelection,
    clearAll,

    // ユーティリティ
    isItemSelected,
    formatHistoryItem,
    formatHistoryItems,
  }
}
