import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import CalculatorButton from '@/components/CalculatorButton.vue'

describe('CalculatorButton', () => {
  it('should render button with value', () => {
    const wrapper = mount(CalculatorButton, {
      props: {
        value: '5',
        type: 'number',
      },
    })

    expect(wrapper.text()).toBe('5')
  })

  it('should emit click event when clicked', async () => {
    const wrapper = mount(CalculatorButton, {
      props: {
        value: '7',
        type: 'number',
      },
    })

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
    expect(wrapper.emitted('click')?.[0]).toEqual(['7'])
  })

  it('should not emit click when disabled', async () => {
    const wrapper = mount(CalculatorButton, {
      props: {
        value: '3',
        type: 'number',
        disabled: true,
      },
    })

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('should apply correct CSS classes for type', () => {
    const wrapper = mount(CalculatorButton, {
      props: {
        value: '+',
        type: 'operator',
      },
    })

    expect(wrapper.classes()).toContain('calculator-button--operator')
  })
})
