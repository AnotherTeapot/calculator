import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ButtonGrid from '@/components/ButtonGrid.vue'
import CalculatorButton from '@/components/CalculatorButton.vue'

describe('ButtonGrid', () => {
  it('should render all number buttons', () => {
    const wrapper = mount(ButtonGrid)
    const buttons = wrapper.findAllComponents(CalculatorButton)

    const numberButtons = buttons.filter(
      b => b.props('type') === 'number'
    )
    expect(numberButtons.length).toBe(10) // 0-9
  })

  it('should render all operator buttons', () => {
    const wrapper = mount(ButtonGrid)
    const buttons = wrapper.findAllComponents(CalculatorButton)

    const operatorButtons = buttons.filter(
      b => b.props('type') === 'operator'
    )
    expect(operatorButtons.length).toBe(4) // +, -, *, /
  })

  it('should emit numberClick when number button is clicked', async () => {
    const wrapper = mount(ButtonGrid)
    const buttons = wrapper.findAllComponents(CalculatorButton)
    const button5 = buttons.find(b => b.props('value') === '5')

    await button5?.vm.$emit('click', '5')
    expect(wrapper.emitted('numberClick')).toBeTruthy()
    expect(wrapper.emitted('numberClick')?.[0]).toEqual(['5'])
  })

  it('should emit operatorClick when operator button is clicked', async () => {
    const wrapper = mount(ButtonGrid)
    const buttons = wrapper.findAllComponents(CalculatorButton)
    const plusButton = buttons.find(b => b.props('value') === '+')

    await plusButton?.vm.$emit('click', '+')
    expect(wrapper.emitted('operatorClick')).toBeTruthy()
    expect(wrapper.emitted('operatorClick')?.[0]).toEqual(['+'])
  })

  it('should emit clearClick when clear button is clicked', async () => {
    const wrapper = mount(ButtonGrid)
    const buttons = wrapper.findAllComponents(CalculatorButton)
    const clearButton = buttons.find(b => b.props('value') === 'C')

    await clearButton?.vm.$emit('click', 'C')
    expect(wrapper.emitted('clearClick')).toBeTruthy()
  })
})
