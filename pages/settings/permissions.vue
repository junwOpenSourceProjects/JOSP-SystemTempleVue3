<template>
  <div class="page">
    <header class="page-header">
      <h1 class="font-display">权限管理</h1>
      <p class="text-muted">角色与权限点示例</p>
    </header>

    <div class="grid">
      <article v-for="role in roles" :key="role.name" class="card role-card">
        <div class="role-head">
          <h3>{{ role.name }}</h3>
          <span class="count">{{ role.permissions.length }} 项权限</span>
        </div>
        <ul class="perms">
          <li v-for="perm in role.permissions" :key="perm">{{ perm }}</li>
        </ul>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const roles = [
  { name: '超级管理员', permissions: ['用户管理', '角色权限', '模板管理', '系统设置', '操作日志'] },
  { name: '运营', permissions: ['模板管理', '系统设置'] },
  { name: '访客', permissions: ['查看仪表盘'] }
]
</script>

<style scoped>
.page { padding-bottom: 64px; }
.page-header { margin-bottom: 32px; }
.page-header h1 { font-size: 32px; font-weight: 600; margin-bottom: 8px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
.role-card { display: flex; flex-direction: column; gap: 14px; }
.role-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.role-head h3 { font-size: 18px; font-weight: 600; }
.count { font-size: 12px; color: var(--color-text-muted); }
.perms { display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: var(--color-text-secondary); }
</style>
