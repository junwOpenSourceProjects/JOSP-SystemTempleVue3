import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UsersPage from '~/pages/users.vue'
import TemplatesPage from '~/pages/templates.vue'
import PermissionsPage from '~/pages/settings/permissions.vue'
import LogsPage from '~/pages/settings/logs.vue'
import SettingsPage from '~/pages/settings/index.vue'

describe('users.vue', () => {
  it('渲染三名示例用户及其角色、状态', () => {
    const wrapper = mount(UsersPage)
    const rows = wrapper.findAll('tbody tr')

    expect(rows).toHaveLength(3)
    expect(wrapper.text()).toContain('管理员')
    expect(wrapper.text()).toContain('admin@example.com')
    expect(wrapper.text()).toContain('超级管理员')
    expect(wrapper.findAll('.status.off')).toHaveLength(1)
    expect(rows[0]!.find('.avatar').text()).toBe('管')
  })
})

describe('templates.vue', () => {
  it('渲染三个模板卡片及包含页面列表', () => {
    const wrapper = mount(TemplatesPage)
    const cards = wrapper.findAll('.template-card')

    expect(cards).toHaveLength(3)
    expect(wrapper.text()).toContain('中后台空白模板')
    expect(wrapper.text()).toContain('Nuxt 4 · @nuxt/ui v4')
    expect(cards[0]!.text()).toContain('包含页面：首页 / 仪表盘')
  })
})

describe('settings/permissions.vue', () => {
  it('按角色渲染权限数量与权限项', () => {
    const wrapper = mount(PermissionsPage)
    const cards = wrapper.findAll('.role-card')

    expect(cards).toHaveLength(3)
    expect(cards[0]!.text()).toContain('5 项权限')
    expect(cards[1]!.text()).toContain('2 项权限')
    expect(cards[2]!.text()).toContain('1 项权限')
    expect(cards[2]!.text()).toContain('查看仪表盘')
  })
})

describe('settings/logs.vue', () => {
  it('渲染四条操作日志记录', () => {
    const wrapper = mount(LogsPage)
    const rows = wrapper.findAll('tbody tr')

    expect(rows).toHaveLength(4)
    expect(wrapper.text()).toContain('登录系统')
    expect(wrapper.text()).toContain('拒绝')
  })
})

describe('settings/index.vue', () => {
  it('展示系统基础设置项', () => {
    const wrapper = mount(SettingsPage)

    expect(wrapper.text()).toContain('JOSP 系统模板')
    expect(wrapper.text()).toContain('Asia/Shanghai (GMT+8)')
    expect(wrapper.text()).toContain('http://localhost:8081/api')
  })
})
