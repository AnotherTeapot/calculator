import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useHistoryStore } from '@/stores/history'

// LocalStorage のモック
const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('useHistoryStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
  })

  describe('初期状態', () => {
    it('should initialize with empty history', () => {
      const store = useHistoryStore()

      expect(store.state.items).toEqual([])
      expect(store.state.selectedItems).toEqual([])
      expect(store.state.maxItems).toBe(100)
    })

    it('should load history from localStorage', () => {
      const mockHistory = [
        {
          id: 'test-1',
          expression: '5 + 3',
          result: '8',
          timestamp: new Date('2024-01-01').toISOString(),
        },
      ]
      localStorageMock.setItem('calculator-history', JSON.stringify(mockHistory))

      const store = useHistoryStore()

      expect(store.state.items).toHaveLength(1)
      expect(store.state.items[0].expression).toBe('5 + 3')
      expect(store.state.items[0].result).toBe('8')
    })
  })

  describe('履歴項目の追加 (要件: 7.1, 7.2, 7.4)', () => {
    it('should add history item', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')

      expect(store.state.items).toHaveLength(1)
      expect(store.state.items[0].expression).toBe('5 + 3')
      expect(store.state.items[0].result).toBe('8')
      expect(store.state.items[0].id).toBeDefined()
      expect(store.state.items[0].timestamp).toBeInstanceOf(Date)
    })

    it('should add new items at the beginning (要件: 7.2)', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      expect(store.state.items).toHaveLength(2)
      expect(store.state.items[0].expression).toBe('10 - 2')
      expect(store.state.items[1].expression).toBe('5 + 3')
    })

    it('should limit history to maxItems (要件: 7.4)', () => {
      const store = useHistoryStore()

      // 101個の履歴を追加
      for (let i = 0; i < 101; i++) {
        store.addItem(`${i} + 1`, `${i + 1}`)
      }

      expect(store.state.items).toHaveLength(100)
      expect(store.state.items[0].expression).toBe('100 + 1')
      expect(store.state.items[99].expression).toBe('1 + 1')
    })

    it('should save to localStorage when adding items (要件: 8.1, 8.2, 8.3, 8.4)', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')

      // nextTick を待つ必要があるため、少し待機
      return new Promise<void>(resolve => {
        setTimeout(() => {
          const stored = localStorageMock.getItem('calculator-history')
          expect(stored).toBeDefined()

          const parsed = JSON.parse(stored!)
          expect(parsed).toHaveLength(1)
          expect(parsed[0].expression).toBe('5 + 3')
          resolve()
        }, 100)
      })
    })
  })

  describe('履歴項目の選択 (要件: 8.1, 8.2)', () => {
    it('should select items', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      const itemId = store.state.items[0].id
      store.selectItems([itemId])

      expect(store.state.selectedItems).toEqual([itemId])
    })

    it('should toggle item selection', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      const itemId = store.state.items[0].id

      // 選択
      store.toggleItemSelection(itemId)
      expect(store.state.selectedItems).toContain(itemId)

      // 選択解除
      store.toggleItemSelection(itemId)
      expect(store.state.selectedItems).not.toContain(itemId)
    })

    it('should support multiple selection (要件: 8.2)', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')
      store.addItem('4 * 5', '20')

      const id1 = store.state.items[0].id
      const id2 = store.state.items[1].id

      store.toggleItemSelection(id1)
      store.toggleItemSelection(id2)

      expect(store.state.selectedItems).toHaveLength(2)
      expect(store.state.selectedItems).toContain(id1)
      expect(store.state.selectedItems).toContain(id2)
    })

    it('should select all items', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')
      store.addItem('4 * 5', '20')

      store.selectAllItems()

      expect(store.state.selectedItems).toHaveLength(3)
    })

    it('should clear selection', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      store.selectAllItems()
      expect(store.state.selectedItems).toHaveLength(2)

      store.clearSelection()
      expect(store.state.selectedItems).toHaveLength(0)
    })

    it('should get selected items', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      const id = store.state.items[0].id
      store.selectItems([id])

      const selectedItems = store.getSelectedItems()
      expect(selectedItems).toHaveLength(1)
      expect(selectedItems[0].expression).toBe('10 - 2')
    })
  })

  describe('履歴項目の削除 (要件: 8.3)', () => {
    it('should delete items by ids', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      const idToDelete = store.state.items[0].id
      store.deleteItems([idToDelete])

      expect(store.state.items).toHaveLength(1)
      expect(store.state.items[0].expression).toBe('5 + 3')
    })

    it('should delete multiple items', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')
      store.addItem('4 * 5', '20')

      const id1 = store.state.items[0].id
      const id2 = store.state.items[1].id

      store.deleteItems([id1, id2])

      expect(store.state.items).toHaveLength(1)
      expect(store.state.items[0].expression).toBe('5 + 3')
    })

    it('should remove deleted items from selection', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')

      const id = store.state.items[0].id
      store.selectItems([id])

      store.deleteItems([id])

      expect(store.state.selectedItems).toHaveLength(0)
    })
  })

  describe('全履歴削除 (要件: 8.4)', () => {
    it('should clear all history', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.addItem('10 - 2', '8')
      store.addItem('4 * 5', '20')

      store.clearAll()

      expect(store.state.items).toHaveLength(0)
      expect(store.state.selectedItems).toHaveLength(0)
    })

    it('should clear localStorage when clearing all', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')
      store.clearAll()

      return new Promise<void>(resolve => {
        setTimeout(() => {
          const stored = localStorageMock.getItem('calculator-history')
          const parsed = JSON.parse(stored!)
          expect(parsed).toHaveLength(0)
          resolve()
        }, 100)
      })
    })
  })

  describe('履歴の表示 (要件: 7.1, 7.2, 7.3)', () => {
    it('should display calculation expression and result (要件: 7.3)', () => {
      const store = useHistoryStore()

      store.addItem('5 + 3', '8')

      const item = store.state.items[0]
      expect(item.expression).toBe('5 + 3')
      expect(item.result).toBe('8')
    })

    it('should maintain chronological order with newest first (要件: 7.2)', () => {
      const store = useHistoryStore()

      store.addItem('1 + 1', '2')
      store.addItem('2 + 2', '4')
      store.addItem('3 + 3', '6')

      expect(store.state.items[0].expression).toBe('3 + 3')
      expect(store.state.items[1].expression).toBe('2 + 2')
      expect(store.state.items[2].expression).toBe('1 + 1')
    })

    it('should include timestamp for each item', () => {
      const store = useHistoryStore()

      const beforeAdd = new Date()
      store.addItem('5 + 3', '8')
      const afterAdd = new Date()

      const item = store.state.items[0]
      expect(item.timestamp.getTime()).toBeGreaterThanOrEqual(beforeAdd.getTime())
      expect(item.timestamp.getTime()).toBeLessThanOrEqual(afterAdd.getTime())
    })
  })

  describe('LocalStorage連携 (要件: 8.1, 8.2, 8.3, 8.4)', () => {
    it('should persist history across store instances', () => {
      const store1 = useHistoryStore()
      store1.addItem('5 + 3', '8')

      return new Promise<void>(resolve => {
        setTimeout(() => {
          // 新しいPiniaインスタンスで新しいストアを作成
          setActivePinia(createPinia())
          const store2 = useHistoryStore()

          expect(store2.state.items).toHaveLength(1)
          expect(store2.state.items[0].expression).toBe('5 + 3')
          resolve()
        }, 100)
      })
    })

    it('should handle localStorage errors gracefully', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      // localStorage.setItem をエラーを投げるようにモック
      const originalSetItem = localStorageMock.setItem
      localStorageMock.setItem = () => {
        throw new Error('Storage quota exceeded')
      }

      const store = useHistoryStore()
      store.addItem('5 + 3', '8')

      return new Promise<void>(resolve => {
        setTimeout(() => {
          // エラーが発生してもアプリケーションは動作し続ける
          expect(store.state.items).toHaveLength(1)

          // 元に戻す
          localStorageMock.setItem = originalSetItem
          consoleErrorSpy.mockRestore()
          resolve()
        }, 100)
      })
    })
  })
})
