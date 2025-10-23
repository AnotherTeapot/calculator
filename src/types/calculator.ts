import type { Decimal } from 'decimal.js'
import type { Fraction } from 'fraction.js'

export type Operator = '+' | '-' | '*' | '/'

export type NumberType = 'decimal' | 'fraction' | 'bigint'

export interface CalculatorState {
  currentValue: string
  previousValue: string
  operator: Operator | null
  isResult: boolean
  expression: string
  numberType: NumberType
  precision: number
}

export interface PrecisionNumber {
  decimal: Decimal
  fraction: Fraction
  bigint: bigint
  display: string
}

export interface HistoryItem {
  id: string
  expression: string
  result: string
  timestamp: Date
}

export interface HistoryState {
  items: HistoryItem[]
  selectedItems: string[]
  maxItems: number
}
