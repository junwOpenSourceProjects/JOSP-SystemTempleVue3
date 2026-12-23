<template>
  <div class="page">
    <header class="page-header">
      <h1 class="font-display">用户管理</h1>
      <p class="text-muted">示例数据 —— 接入后端后替换为接口数据</p>
    </header>

    <div class="card table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>用户</th>
            <th>角色</th>
            <th>部门</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.email">
            <td>
              <div class="user-cell">
                <span class="avatar">{{ user.name.slice(0, 1) }}</span>
                <div>
                  <p>{{ user.name }}</p>
                  <p class="text-muted small">{{ user.email }}</p>
                </div>
              </div>
            </td>
            <td>{{ user.role }}</td>
            <td>{{ user.dept }}</td>
            <td>
              <span class="status" :class="{ off: !user.active }">{{ user.active ? '启用' : '停用' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const users = [
  { name: '管理员', email: 'admin@example.com', role: '超级管理员', dept: '平台运营部', active: true },
  { name: '运营同学', email: 'ops@example.com', role: '运营', dept: '平台运营部', active: true },
  { name: '只读访客', email: 'guest@example.com', role: '访客', dept: '外部协作', active: false }
]
</script>

<style scoped>
.page { padding-bottom: 64px; }
.page-header { margin-bottom: 32px; }
.page-header h1 { font-size: 32px; font-weight: 600; margin-bottom: 8px; }
.table-wrap { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; font-size: 14px; }
.table th { text-align: left; font-weight: 500; color: var(--color-text-muted); padding: 0 12px 12px 0; white-space: nowrap; }
.table td { padding: 14px 12px 14px 0; border-top: 1px solid var(--color-border-light); vertical-align: middle; }
.user-cell { display: flex; align-items: center; gap: 12px; }
.avatar { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 999px; background: var(--color-bg-secondary); color: var(--color-brand); font-weight: 600; }
.small { font-size: 12px; }
.status { font-size: 12px; padding: 4px 10px; border-radius: 999px; background: var(--color-success-bg); color: #1f7a3a; }
.status.off { background: var(--color-bg-secondary); color: var(--color-text-muted); }
</style>
