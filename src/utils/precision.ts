import { Decimal } from 'decimal.js'
import { Fraction } from 'fraction.js'
import type { NumberType, PrecisionNumber } from '@/types/calculator'

/**
 * 数値を指定された形式でフォーマットする
 */
export function formatNumber(
  value: string | number,
  type: NumberType = 'decimal',
  maxDigits: number = 15
): string {
  try {
    switch (type) {
      case 'decimal': {
        const decimal = new Decimal(value)
        const str = decimal.toString()

        // 最大桁数を超える場合は指数表記
        if (str.replace(/[.-]/g, '').length > maxDigits) {
          return decimal.toExponential()
        }

        return str
      }

      case 'fraction': {
        const fraction = new Fraction(value)
        return fraction.toFraction()
      }

      case 'bigint': {
        const num = typeof value === 'string' ? Number.parseFloat(value) : value
        return BigInt(Math.floor(num)).toString()
      }

      default:
        return String(value)
    }
  } catch {
    return '0'
  }
}

/**
 * 数値を表示用にフォーマットする（カンマ区切りなど）
 */
export function formatDisplayNumber(value: string, locale: string = 'ja-JP'): string {
  try {
    const num = Number.parseFloat(value)
    if (Number.isNaN(num)) return '0'

    // 整数部分が長すぎる場合は指数表記
    const absNum = Math.abs(num)
    if (absNum >= 1e15 || (absNum > 0 && absNum < 1e-10)) {
      return num.toExponential(10)
    }

    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 10,
      useGrouping: true,
    }).format(num)
  } catch {
    return '0'
  }
}

/**
 * PrecisionNumberから指定された型の値を取得
 */
export function extractValue(precisionNumber: PrecisionNumber, type: NumberType): string {
  switch (type) {
    case 'decimal':
      return precisionNumber.decimal.toString()
    case 'fraction':
      return precisionNumber.fraction.toFraction()
    case 'bigint':
      return precisionNumber.bigint.toString()
    default:
      return precisionNumber.display
  }
}

/**
 * 文字列を数値型に変換
 */
export function parseNumberString(value: string, type: NumberType = 'decimal'): string {
  try {
    switch (type) {
      case 'decimal': {
        const decimal = new Decimal(value)
        return decimal.toString()
      }

      case 'fraction': {
        const fraction = new Fraction(value)
        return fraction.toFraction()
      }

      case 'bigint': {
        const num = Number.parseFloat(value)
        return BigInt(Math.floor(num)).toString()
      }

      default:
        return value
    }
  } catch {
    return '0'
  }
}

/**
 * 数値の桁数を取得
 */
export function getDigitCount(value: string): number {
  const cleaned = value.replace(/[.-]/g, '')
  return cleaned.length
}

/**
 * 数値が最大桁数を超えているかチェック
 */
export function exceedsMaxDigits(value: string, maxDigits: number = 15): boolean {
  return getDigitCount(value) > maxDigits
}

/**
 * 小数点を含む文字列かチェック
 */
export function hasDecimalPoint(value: string): boolean {
  return value.includes('.')
}

/**
 * 数値文字列を正規化（先頭のゼロを削除など）
 */
export function normalizeNumberString(value: string): string {
  if (!value || value === '0') return '0'

  try {
    const decimal = new Decimal(value)
    return decimal.toString()
  } catch {
    return '0'
  }
}
