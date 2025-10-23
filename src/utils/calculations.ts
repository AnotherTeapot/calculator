import { Decimal } from 'decimal.js'
import { Fraction } from 'fraction.js'
import type { NumberType, Operator, PrecisionNumber } from '@/types/calculator'

export class CalculationError extends Error {
  type: 'DIVISION_BY_ZERO' | 'OVERFLOW' | 'INVALID_INPUT' | 'PRECISION_LOSS'

  constructor(
    message: string,
    type: 'DIVISION_BY_ZERO' | 'OVERFLOW' | 'INVALID_INPUT' | 'PRECISION_LOSS'
  ) {
    super(message)
    this.name = 'CalculationError'
    this.type = type
  }
}

export class PrecisionCalculator {
  private precision: number

  constructor(precision: number = 50) {
    this.precision = precision
    Decimal.set({ precision: this.precision })
  }

  getPrecision(): number {
    return this.precision
  }

  performCalculation(
    a: string,
    b: string,
    operator: Operator,
    type: NumberType = 'decimal'
  ): PrecisionNumber {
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
      case '+':
        result = decimalA.plus(decimalB)
        break
      case '-':
        result = decimalA.minus(decimalB)
        break
      case '*':
        result = decimalA.times(decimalB)
        break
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
      display: result.toString(),
    }
  }

  private calculateFraction(a: string, b: string, operator: Operator): PrecisionNumber {
    const fractionA = new Fraction(a)
    const fractionB = new Fraction(b)
    let result: Fraction

    switch (operator) {
      case '+':
        result = fractionA.add(fractionB)
        break
      case '-':
        result = fractionA.sub(fractionB)
        break
      case '*':
        result = fractionA.mul(fractionB)
        break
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
      display: result.toFraction(),
    }
  }

  private calculateBigInt(a: string, b: string, operator: Operator): PrecisionNumber {
    // 整数部分のみを抽出
    const bigintA = BigInt(Math.floor(Number.parseFloat(a)))
    const bigintB = BigInt(Math.floor(Number.parseFloat(b)))
    let result: bigint

    switch (operator) {
      case '+':
        result = bigintA + bigintB
        break
      case '-':
        result = bigintA - bigintB
        break
      case '*':
        result = bigintA * bigintB
        break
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
      display: result.toString(),
    }
  }
}
