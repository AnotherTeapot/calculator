import { ref } from 'vue'
import type { HistoryItem } from '@/types/calculator'

/**
 * 共有機能コンポーザブル
 * 要件: 9.1, 9.2, 9.3, 9.4
 *
 * Web Share API とクリップボード機能を提供
 */
export const useShare = () => {
  /**
   * Web Share API がサポートされているかどうか
   * 要件: 9.2 - Web Share API の利用可能性チェック
   */
  const isShareSupported = ref(!!navigator.share)

  /**
   * クリップボード API がサポートされているかどうか
   * 要件: 9.3 - クリップボード機能の利用可能性チェック
   */
  const isClipboardSupported = ref(!!navigator.clipboard)

  /**
   * 共有処理の実行状態
   */
  const isSharing = ref(false)

  /**
   * 最後のエラーメッセージ
   */
  const lastError = ref<string | null>(null)

  /**
   * 履歴項目をテキスト形式に変換
   * 要件: 9.4 - 共有テキストに計算式と結果を含める
   */
  const formatItemsForShare = (items: HistoryItem[]): string => {
    return items.map(item => `${item.expression} = ${item.result}`).join('\n')
  }

  /**
   * 履歴項目を共有
   * 要件: 9.1, 9.2, 9.3, 9.4
   */
  const shareItems = async (items: HistoryItem[]): Promise<boolean> => {
    if (items.length === 0) {
      lastError.value = '共有する項目がありません'
      return false
    }

    isSharing.value = true
    lastError.value = null

    try {
      const text = formatItemsForShare(items)

      // Web Share API が利用可能な場合は使用 (要件: 9.2)
      if (navigator.share) {
        try {
          await navigator.share({
            title: '電卓の計算結果',
            text: text,
          })
          isSharing.value = false
          return true
        } catch (error) {
          // ユーザーがキャンセルした場合は AbortError が発生
          if (error instanceof Error && error.name === 'AbortError') {
            isSharing.value = false
            return false
          }
          // その他のエラーの場合はフォールバック
          console.warn('Web Share API failed, falling back to clipboard:', error)
        }
      }

      // フォールバック: クリップボードにコピー (要件: 9.3)
      const success = await copyToClipboard(text)
      isSharing.value = false
      return success
    } catch (error) {
      lastError.value = error instanceof Error ? error.message : '共有に失敗しました'
      isSharing.value = false
      return false
    }
  }

  /**
   * テキストをクリップボードにコピー
   * 要件: 9.3 - クリップボードへのコピー機能
   */
  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      // Clipboard API を使用
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        return true
      }

      // フォールバック: 古いブラウザ向けの方法
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        document.body.removeChild(textArea)

        if (successful) {
          return true
        }
        throw new Error('コピーに失敗しました')
      } catch (error) {
        document.body.removeChild(textArea)
        throw error
      }
    } catch (error) {
      lastError.value =
        error instanceof Error ? error.message : 'クリップボードへのコピーに失敗しました'
      return false
    }
  }

  /**
   * 単一の履歴項目を共有
   * 要件: 9.1 - 履歴項目の共有
   */
  const shareItem = async (item: HistoryItem): Promise<boolean> => {
    return shareItems([item])
  }

  /**
   * テキストを直接共有
   * 要件: 9.1, 9.2, 9.3
   */
  const shareText = async (text: string, title?: string): Promise<boolean> => {
    if (!text) {
      lastError.value = '共有するテキストがありません'
      return false
    }

    isSharing.value = true
    lastError.value = null

    try {
      // Web Share API が利用可能な場合は使用
      if (navigator.share) {
        try {
          await navigator.share({
            title: title || '電卓の計算結果',
            text: text,
          })
          isSharing.value = false
          return true
        } catch (error) {
          if (error instanceof Error && error.name === 'AbortError') {
            isSharing.value = false
            return false
          }
          console.warn('Web Share API failed, falling back to clipboard:', error)
        }
      }

      // フォールバック: クリップボードにコピー
      const success = await copyToClipboard(text)
      isSharing.value = false
      return success
    } catch (error) {
      lastError.value = error instanceof Error ? error.message : '共有に失敗しました'
      isSharing.value = false
      return false
    }
  }

  /**
   * エラーをクリア
   */
  const clearError = () => {
    lastError.value = null
  }

  return {
    // 状態
    isShareSupported,
    isClipboardSupported,
    isSharing,
    lastError,

    // アクション
    shareItems,
    shareItem,
    shareText,
    copyToClipboard,
    clearError,

    // ユーティリティ
    formatItemsForShare,
  }
}
