import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import History from '@/components/History.vue'
import { useHistoryStore } from '@/stores/history'

describe('History', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should show empty message when no history items', () => {
    const wrapper = mount(History)
    expect(wrapper.text()).toContain('履歴がありません')
  })

  it('should render history items', async () => {
    const wrapper = mount(History)
    const store = useHistoryStore()

    store.addItem('5 + 3', '8')
    store.addItem('10 - 2', '8')

    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.history-item').length).toBe(2)
  })

  it('should display expression and result for each item', () => {
    const wrapper = mount(History)
    const store = useHistoryStore()

    store.addItem('5 + 3', '8')

    expect(wrapper.text()).toContain('5 + 3')
    expect(wrapper.text()).toContain('= 8')
  })

  it('should select item when clicked', async () => {
    const wrapper = mount(History)
    const store = useHistoryStore()

    store.addItem('5 + 3', '8')

    const item = wrapper.find('.history-item')
    await item.trigger('click')

    expect(item.classes()).toContain('selected')
  })

  it('should show delete button when items are selected', async () => {
    const wrapper = mount(History)
    const store = useHistoryStore()

    store.addItem('5 + 3', '8')

    const item = wrapper.find('.history-item')
    await item.trigger('click')

    expect(wrapper.find('.delete-button').exists()).toBe(true)
  })

  it('should delete selected items', async () => {
    const wrapper = mount(History)
    const store = useHistoryStore()

    store.addItem('5 + 3', '8')
    store.addItem('10 - 2', '8')

    await wrapper.vm.$nextTick()

    const item = wrapper.find('.history-item')
    await item.trigger('click')

    const deleteButton = wrapper.find('.delete-button')
    await deleteButton.trigger('click')

    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.history-item').length).toBe(1)
  })
})
