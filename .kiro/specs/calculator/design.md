# 設計文書

## 概要

Vue 3 + TypeScript + Viteを使用したモダンな電卓アプリケーションです。Composition API、Pinia状態管理、履歴機能、共有機能を備えた単一ページアプリケーション（SPA）として実装します。

## アーキテクチャ

### 全体構成

```
src/
├── components/          # Vue コンポーネント
│   ├── Calculator.vue   # メイン電卓コンポーネント
│   ├── Display.vue      # 表示画面コンポーネント
│   ├── ButtonGrid.vue   # ボタングリッドコンポーネント
│   ├── CalculatorButton.vue # 個別ボタンコンポーネント
│   └── History.vue      # 履歴コンポーネント
├── stores/              # Pinia ストア
│   ├── calculator.ts    # 電卓の状態管理
│   └── history.ts       # 履歴の状態管理
├── composables/         # VueUse カスタムコンポーザブル
│   ├── useCalculator.ts # 電卓ロジック
│   ├── useHistory.ts    # 履歴管理ロジック
│   └── useShare.ts      # 共有機能ロジック
├── types/               # TypeScript 型定義
│   └── calculator.ts    # 電卓関連の型
├── utils/               # ユーティリティ関数
│   ├── calculations.ts  # 高精度計算処理関数
│   └── precision.ts     # 精度管理ユーティリティ
├── router/              # Vue Router 設定
│   └── index.ts         # ルーティング設定
├── App.vue              # ルートコンポーネント
└── main.ts              # エントリーポイント
```

### 技術スタック

- **フレームワーク**: Vue 3 (Composition API)
- **言語**: TypeScript
- **ビルドツール**: Vite
- **状態管理**: Pinia
- **ルーティング**: Vue Router
- **ユーティリティ**: VueUse
- **テスト**: Vitest
- **リンター/フォーマッター**: Biome v2
- **スタイリング**: CSS3 (Grid Layout, Flexbox)
- **高精度計算**: decimal.js (固定小数点数), fraction.js (有理数), BigInt (多倍長整数)

## コンポーネントとインターフェース

### 1. Calculator.vue (メインコンポーネント)

**責任**: 電卓全体のレイアウトと子コンポーネントの統合

**Props**: なし

**Emits**: なし

**主要機能**:
- Display、ButtonGrid、Historyコンポーネントの配置
- レスポンシブレイアウトの実装

### 2. Display.vue (表示コンポーネント)

**責任**: 現在の数値、計算式、結果の表示

**Props**:
```typescript
interface DisplayProps {
  currentValue: string
  expression: string
  isResult: boolean
  numberType: NumberType
  precisionNumber?: PrecisionNumber
}
```

**主要機能**:
- 数値のフォーマット表示
- 長い数値の省略表示
- エラーメッセージの表示

### 3. ButtonGrid.vue (ボタングリッドコンポーネント)

**責任**: 電卓ボタンのレイアウトと配置

**Props**: なし

**Emits**:
```typescript
interface ButtonGridEmits {
  numberClick: [value: string]
  operatorClick: [operator: Operator]
  equalsClick: []
  clearClick: []
  decimalClick: []
}
```

**主要機能**:
- 3×4数字ボタングリッドの実装
- 演算子ボタンの配置
- 機能ボタン（クリア、イコール、小数点）の配置

### 4. CalculatorButton.vue (個別ボタンコンポーネント)

**責任**: 個別ボタンの表示と操作

**Props**:
```typescript
interface ButtonProps {
  value: string
  type: 'number' | 'operator' | 'function'
  variant?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
}
```

**Emits**:
```typescript
interface ButtonEmits {
  click: [value: string]
}
```

**主要機能**:
- ボタンの視覚的フィードバック
- アクセシビリティ対応（キーボード操作）
- ボタンタイプ別のスタイリング

### 5. History.vue (履歴コンポーネント)

**責任**: 計算履歴の表示と管理

**Props**: なし

**Emits**:
```typescript
interface HistoryEmits {
  selectItems: [items: HistoryItem[]]
  deleteItems: [items: HistoryItem[]]
  shareItems: [items: HistoryItem[]]
  clearAll: []
}
```

**主要機能**:
- 履歴リストの表示
- 複数選択機能
- 削除・共有ボタンの表示

## データモデル

### 型定義 (types/calculator.ts)

```typescript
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
```

### Pinia ストア

#### Calculator Store (stores/calculator.ts)

```typescript
export const useCalculatorStore = defineStore('calculator', () => {
  const state = ref<CalculatorState>({
    currentValue: '0',
    previousValue: '',
    operator: null,
    isResult: false,
    expression: ''
  })

  // アクション
  const inputNumber = (value: string) => { /* 実装 */ }
  const inputOperator = (operator: Operator) => { /* 実装 */ }
  const calculate = () => { /* 実装 */ }
  const clear = () => { /* 実装 */ }
  const inputDecimal = () => { /* 実装 */ }

  return {
    state: readonly(state),
    inputNumber,
    inputOperator,
    calculate,
    clear,
    inputDecimal
  }
})
```

#### History Store (stores/history.ts)

```typescript
export const useHistoryStore = defineStore('history', () => {
  const state = ref<HistoryState>({
    items: [],
    selectedItems: [],
    maxItems: 100
  })

  // アクション
  const addItem = (expression: string, result: string) => { /* 実装 */ }
  const deleteItems = (ids: string[]) => { /* 実装 */ }
  const selectItems = (ids: string[]) => { /* 実装 */ }
  const clearAll = () => { /* 実装 */ }

  return {
    state: readonly(state),
    addItem,
    deleteItems,
    selectItems,
    clearAll
  }
})
```

## エラーハンドリング

### エラータイプ

1. **ゼロ除算エラー**: 除算演算子で0による除算が発生した場合
2. **オーバーフローエラー**: 計算結果が表示可能な範囲を超えた場合
3. **無効な入力エラー**: 不正な数値形式が入力された場合

### エラー処理戦略

```typescript
// utils/calculations.ts
import { Decimal } from 'decimal.js'
import { Fraction } from 'fraction.js'

export class CalculationError extends Error {
  constructor(
    message: string,
    public type: 'DIVISION_BY_ZERO' | 'OVERFLOW' | 'INVALID_INPUT' | 'PRECISION_LOSS'
  ) {
    super(message)
    this.name = 'CalculationError'
  }
}

export class PrecisionCalculator {
  private precision: number
  
  constructor(precision: number = 50) {
    this.precision = precision
    Decimal.set({ precision })
  }

  performCalculation(
    a: string,
    b: string,
    operator: Operator,
    type: NumberType = 'decimal'
  ): PrecisionNumber => {
    try {
      switch (type) {
        case 'decimal':
          return this.calculateDecimal(a, b, operator)
        case 'fraction':
          return this.calculateFraction(a, b, operator)
        case 'bigint':
          return this.calculateBigInt(a, b, operator)
        default:
          throw new CalculationError('無効な数値タイプです', 'INVALID_INPUT')
      }
    } catch (error) {
      if (error instanceof CalculationError) {
        throw error
      }
      throw new CalculationError('計算エラーが発生しました', 'INVALID_INPUT')
    }
  }

  private calculateDecimal(a: string, b: string, operator: Operator): PrecisionNumber {
    const decimalA = new Decimal(a)
    const decimalB = new Decimal(b)
    let result: Decimal

    switch (operator) {
      case '+': result = decimalA.plus(decimalB); break
      case '-': result = decimalA.minus(decimalB); break
      case '*': result = decimalA.times(decimalB); break
      case '/':
        if (decimalB.isZero()) {
          throw new CalculationError('ゼロで除算することはできません', 'DIVISION_BY_ZERO')
        }
        result = decimalA.dividedBy(decimalB)
        break
      default:
        throw new CalculationError('無効な演算子です', 'INVALID_INPUT')
    }

    return {
      decimal: result,
      fraction: new Fraction(result.toString()),
      bigint: BigInt(result.floor().toString()),
      display: result.toString()
    }
  }

  private calculateFraction(a: string, b: string, operator: Operator): PrecisionNumber {
    const fractionA = new Fraction(a)
    const fractionB = new Fraction(b)
    let result: Fraction

    switch (operator) {
      case '+': result = fractionA.add(fractionB); break
      case '-': result = fractionA.sub(fractionB); break
      case '*': result = fractionA.mul(fractionB); break
      case '/':
        if (fractionB.valueOf() === 0) {
          throw new CalculationError('ゼロで除算することはできません', 'DIVISION_BY_ZERO')
        }
        result = fractionA.div(fractionB)
        break
      default:
        throw new CalculationError('無効な演算子です', 'INVALID_INPUT')
    }

    return {
      decimal: new Decimal(result.valueOf()),
      fraction: result,
      bigint: BigInt(Math.floor(result.valueOf())),
      display: result.toFraction()
    }
  }

  private calculateBigInt(a: string, b: string, operator: Operator): PrecisionNumber {
    // 整数部分のみを抽出
    const bigintA = BigInt(Math.floor(parseFloat(a)))
    const bigintB = BigInt(Math.floor(parseFloat(b)))
    let result: bigint

    switch (operator) {
      case '+': result = bigintA + bigintB; break
      case '-': result = bigintA - bigintB; break
      case '*': result = bigintA * bigintB; break
      case '/':
        if (bigintB === 0n) {
          throw new CalculationError('ゼロで除算することはできません', 'DIVISION_BY_ZERO')
        }
        result = bigintA / bigintB
        break
      default:
        throw new CalculationError('無効な演算子です', 'INVALID_INPUT')
    }

    return {
      decimal: new Decimal(result.toString()),
      fraction: new Fraction(result.toString()),
      bigint: result,
      display: result.toString()
    }
  }
}
```

## テスト戦略

### テスト構成

1. **ユニットテスト**: 個別関数とコンポーザブルのテスト
2. **コンポーネントテスト**: Vue コンポーネントの動作テスト
3. **統合テスト**: ストア間の連携テスト

### テストファイル構成

```
tests/
├── unit/
│   ├── utils/
│   │   ├── calculations.test.ts
│   │   ├── precision.test.ts
│   │   └── precision-patterns.test.ts
│   └── composables/
│       ├── useCalculator.test.ts
│       ├── useHistory.test.ts
│       └── useShare.test.ts
├── components/
│   ├── Calculator.test.ts
│   ├── Display.test.ts
│   ├── ButtonGrid.test.ts
│   ├── CalculatorButton.test.ts
│   └── History.test.ts
├── stores/
│   ├── calculator.test.ts
│   └── history.test.ts
└── precision/
    ├── decimal-precision.test.ts
    ├── fraction-precision.test.ts
    ├── bigint-precision.test.ts
    └── cross-type-conversion.test.ts
```

### 高精度計算テストパターン

```typescript
// tests/unit/utils/calculations.test.ts
import { describe, it, expect } from 'vitest'
import { PrecisionCalculator, CalculationError } from '@/utils/calculations'

describe('PrecisionCalculator', () => {
  const calculator = new PrecisionCalculator(50)

  describe('Decimal precision calculations', () => {
    it('should handle floating point precision issues', () => {
      const result = calculator.performCalculation('0.1', '0.2', '+', 'decimal')
      expect(result.display).toBe('0.3')
      expect(result.decimal.toString()).toBe('0.3')
    })

    it('should maintain precision in complex calculations', () => {
      const result = calculator.performCalculation(
        '999999999999999999.123456789',
        '0.000000000000000001',
        '+',
        'decimal'
      )
      expect(result.decimal.toString()).toBe('999999999999999999.123456789000000001')
    })

    it('should handle very large numbers', () => {
      const largeA = '1'.repeat(100)
      const largeB = '2'.repeat(100)
      const result = calculator.performCalculation(largeA, largeB, '+', 'decimal')
      expect(result.decimal.toString()).toMatch(/^[0-9]+$/)
    })
  })

  describe('Fraction calculations', () => {
    it('should perform exact fraction arithmetic', () => {
      const result = calculator.performCalculation('1/3', '1/6', '+', 'fraction')
      expect(result.display).toBe('1/2')
      expect(result.fraction.toFraction()).toBe('1/2')
    })

    it('should handle repeating decimals as fractions', () => {
      const result = calculator.performCalculation('0.333333333', '0.166666667', '+', 'fraction')
      // 近似値として1/2に収束することを確認
      expect(result.fraction.valueOf()).toBeCloseTo(0.5, 6)
    })

    it('should simplify fractions automatically', () => {
      const result = calculator.performCalculation('2/4', '3/6', '+', 'fraction')
      expect(result.display).toBe('1')
    })
  })

  describe('BigInt calculations', () => {
    it('should handle very large integer operations', () => {
      const largeA = '123456789012345678901234567890'
      const largeB = '987654321098765432109876543210'
      const result = calculator.performCalculation(largeA, largeB, '+', 'bigint')
      expect(result.bigint.toString()).toBe('1111111110111111111011111111100')
    })

    it('should perform integer division with truncation', () => {
      const result = calculator.performCalculation('10', '3', '/', 'bigint')
      expect(result.bigint.toString()).toBe('3')
    })

    it('should handle negative large integers', () => {
      const result = calculator.performCalculation('-999999999999999999', '1', '+', 'bigint')
      expect(result.bigint.toString()).toBe('-999999999999999998')
    })
  })

  describe('Individual type precision tests', () => {
    it('should maintain consistency for decimal operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'decimal')
      expect(result.decimal.toNumber()).toBe(8)
      expect(result.display).toBe('8')
    })

    it('should maintain consistency for fraction operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'fraction')
      expect(result.fraction.valueOf()).toBe(8)
      expect(result.display).toBe('8')
    })

    it('should maintain consistency for bigint operations', () => {
      const result = calculator.performCalculation('5', '3', '+', 'bigint')
      expect(result.bigint.toString()).toBe('8')
      expect(result.display).toBe('8')
    })

    it('should handle precision differences appropriately', () => {
      // 小数点を含む計算での型間の違いを確認
      const decimalResult = calculator.performCalculation('10', '3', '/', 'decimal')
      const fractionResult = calculator.performCalculation('10', '3', '/', 'fraction')
      
      expect(decimalResult.decimal.toString()).toMatch(/^3\.3+/)
      expect(fractionResult.display).toBe('10/3')
    })
  })

  describe('Edge cases and error handling', () => {
    it('should throw error for division by zero in all types', () => {
      expect(() => calculator.performCalculation('5', '0', '/', 'decimal')).toThrow(CalculationError)
      expect(() => calculator.performCalculation('5', '0', '/', 'fraction')).toThrow(CalculationError)
      expect(() => calculator.performCalculation('5', '0', '/', 'bigint')).toThrow(CalculationError)
    })

    it('should handle invalid input gracefully', () => {
      expect(() => calculator.performCalculation('abc', '123', '+', 'decimal')).toThrow(CalculationError)
      expect(() => calculator.performCalculation('', '123', '+', 'decimal')).toThrow(CalculationError)
    })

    it('should handle large number scenarios with proper precision', () => {
      // 非常に大きな数値での計算テスト
      const large = '9'.repeat(50)
      const result = calculator.performCalculation(large, '1', '+', 'decimal')
      
      expect(result.decimal.isFinite()).toBe(true)
      expect(result.decimal.toString()).toMatch(/^[0-9]+$/)
      expect(result.decimal.toString().length).toBeGreaterThan(50)
    })

    it('should respect precision settings for decimal calculations', () => {
      const highPrecisionCalc = new PrecisionCalculator(100)
      const result = highPrecisionCalc.performCalculation('1', '3', '/', 'decimal')
      
      expect(result.decimal.decimalPlaces()).toBeLessThanOrEqual(100)
      expect(result.decimal.toString().length).toBeGreaterThan(10)
    })
  })
})

// tests/precision/decimal-precision.test.ts
describe('Decimal Precision Edge Cases', () => {
  const calculator = new PrecisionCalculator(100)

  it('should handle scientific notation', () => {
    const result = calculator.performCalculation('1e-10', '2e-10', '+', 'decimal')
    expect(result.decimal.toString()).toBe('3e-10')
  })

  it('should maintain precision in chain calculations', () => {
    let result = calculator.performCalculation('1', '3', '/', 'decimal')
    result = calculator.performCalculation(result.display, '3', '*', 'decimal')
    expect(result.decimal.toString()).toBe('1')
  })
})

// tests/precision/fraction-precision.test.ts
describe('Fraction Precision Edge Cases', () => {
  const calculator = new PrecisionCalculator()

  it('should handle mixed number formats', () => {
    const result = calculator.performCalculation('1.5', '1/2', '+', 'fraction')
    expect(result.display).toBe('2')
  })

  it('should handle improper fractions', () => {
    const result = calculator.performCalculation('7/3', '5/3', '+', 'fraction')
    expect(result.display).toBe('4')
  })
})

// tests/precision/cross-type-conversion.test.ts
describe('Type Conversion API Tests', () => {
  const calculator = new PrecisionCalculator()

  it('should provide conversion utilities between types', () => {
    // 各型での同じ計算結果を個別に検証
    const decimalResult = calculator.performCalculation('0.75', '0.25', '+', 'decimal')
    const fractionResult = calculator.performCalculation('3/4', '1/4', '+', 'fraction')
    
    expect(decimalResult.decimal.toNumber()).toBe(1)
    expect(fractionResult.fraction.valueOf()).toBe(1)
  })

  it('should handle type conversion through utility functions', () => {
    // 型変換は専用のユーティリティ関数でテスト
    const decimalValue = new Decimal('0.5')
    const fractionValue = new Fraction('1/2')
    
    expect(decimalValue.toNumber()).toBe(0.5)
    expect(fractionValue.valueOf()).toBe(0.5)
  })

  it('should maintain precision during manual conversions', () => {
    const preciseDecimal = new Decimal('0.123456789012345678901234567890')
    const convertedFraction = new Fraction(preciseDecimal.toString())
    
    expect(convertedFraction.valueOf()).toBeCloseTo(preciseDecimal.toNumber(), 15)
  })
})
```

## 共有機能の実装

### Web Share API対応

```typescript
// composables/useShare.ts
import { ref } from 'vue'

export const useShare = () => {
  const isShareSupported = ref(!!navigator.share)

  const shareItems = async (items: HistoryItem[]) => {
    const text = items
      .map(item => `${item.expression} = ${item.result}`)
      .join('\n')

    if (navigator.share) {
      try {
        await navigator.share({
          title: '電卓の計算結果',
          text: text
        })
      } catch (error) {
        // フォールバック: クリップボードにコピー
        await copyToClipboard(text)
      }
    } else {
      await copyToClipboard(text)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      // 成功通知の表示
    } catch (error) {
      // エラーハンドリング
    }
  }

  return {
    isShareSupported,
    shareItems
  }
}
```

## レスポンシブデザイン

### ブレークポイント

- **モバイル**: 320px - 768px
- **タブレット**: 768px - 1024px
- **デスクトップ**: 1024px以上

### レイアウト戦略

```css
/* モバイルファースト設計 */
.calculator {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 1rem;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.history {
  max-height: 300px;
  overflow-y: auto;
}

/* タブレット以上 */
@media (min-width: 768px) {
  .calculator {
    max-width: 500px;
  }
  
  .button-grid {
    gap: 1rem;
  }
  
  .history {
    max-height: 400px;
  }
}

/* デスクトップ */
@media (min-width: 1024px) {
  .app {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 2rem;
  }
  
  .history {
    max-height: 600px;
  }
}
```

## パフォーマンス最適化

### 最適化戦略

1. **コンポーネント分割**: 機能別の小さなコンポーネントに分割
2. **算出プロパティ**: 重い計算処理のキャッシュ
3. **仮想スクロール**: 大量の履歴項目の効率的な表示
4. **遅延読み込み**: 履歴コンポーネントの条件付きレンダリング

### 実装例

```typescript
// composables/useCalculator.ts
import { computed, ref } from 'vue'

export const useCalculator = () => {
  const state = ref<CalculatorState>({ /* 初期状態 */ })

  // 算出プロパティでフォーマット済み表示値をキャッシュ
  const formattedDisplay = computed(() => {
    const value = parseFloat(state.value.currentValue)
    if (isNaN(value)) return '0'
    
    // 数値フォーマット処理
    return new Intl.NumberFormat('ja-JP', {
      maximumFractionDigits: 10
    }).format(value)
  })

  return {
    state: readonly(state),
    formattedDisplay,
    // その他のメソッド
  }
}
```