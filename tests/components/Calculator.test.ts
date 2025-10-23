import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import Calculator from '@/components/Calculator.vue'
import Display from '@/components/Display.vue'
import ButtonGrid from '@/components/ButtonGrid.vue'

describe('Calculator', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should render Display and ButtonGrid components', () => {
    const wrapper = mount(Calculator)

    expect(wrapper.findComponent(Display).exists()).toBe(true)
    expect(wrapper.findComponent(ButtonGrid).exists()).toBe(true)
  })

  it('should handle number input', async () => {
    const wrapper = mount(Calculator)
    const buttonGrid = wrapper.findComponent(ButtonGrid)

    await buttonGrid.vm.$emit('numberClick', '5')

    const display = wrapper.findComponent(Display)
    expect(display.props('currentValue')).toBe('5')
  })

  it('should handle operator input', async () => {
    const wrapper = mount(Calculator)
    const buttonGrid = wrapper.findComponent(ButtonGrid)

    await buttonGrid.vm.$emit('numberClick', '5')
    await buttonGrid.vm.$emit('operatorClick', '+')
    await buttonGrid.vm.$emit('numberClick', '3')

    const display = wrapper.findComponent(Display)
    expect(display.props('expression')).toContain('+')
  })

  it('should handle calculation', async () => {
    const wrapper = mount(Calculator)
    const buttonGrid = wrapper.findComponent(ButtonGrid)

    await buttonGrid.vm.$emit('numberClick', '5')
    await buttonGrid.vm.$emit('operatorClick', '+')
    await buttonGrid.vm.$emit('numberClick', '3')
    await buttonGrid.vm.$emit('equalsClick')

    const display = wrapper.findComponent(Display)
    expect(display.props('currentValue')).toBe('8')
  })

  it('should handle clear operation', async () => {
    const wrapper = mount(Calculator)
    const buttonGrid = wrapper.findComponent(ButtonGrid)

    await buttonGrid.vm.$emit('numberClick', '5')
    await buttonGrid.vm.$emit('clearClick')

    const display = wrapper.findComponent(Display)
    expect(display.props('currentValue')).toBe('0')
  })
})
