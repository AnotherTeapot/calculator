import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Display from '@/components/Display.vue'

describe('Display', () => {
  it('should render current value', () => {
    const wrapper = mount(Display, {
      props: {
        currentValue: '123',
        expression: '',
        isResult: false,
        numberType: 'decimal',
      },
    })

    expect(wrapper.text()).toContain('123')
  })

  it('should display error message when error prop is provided', () => {
    const wrapper = mount(Display, {
      props: {
        currentValue: '0',
        expression: '',
        isResult: false,
        numberType: 'decimal',
        error: 'エラー: ゼロ除算',
      },
    })

    expect(wrapper.text()).toContain('エラー: ゼロ除算')
  })

  it('should show expression when provided', () => {
    const wrapper = mount(Display, {
      props: {
        currentValue: '10',
        expression: '5 + 5',
        isResult: false,
        numberType: 'decimal',
      },
    })

    expect(wrapper.text()).toContain('5 + 5')
  })

  it('should apply result class when isResult is true', () => {
    const wrapper = mount(Display, {
      props: {
        currentValue: '100',
        expression: '50 + 50',
        isResult: true,
        numberType: 'decimal',
      },
    })

    const valueElement = wrapper.find('.display__value')
    expect(valueElement.classes()).toContain('display__value--result')
  })
})
