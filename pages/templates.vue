<template>
  <div class="page">
    <header class="page-header">
      <h1 class="font-display">模板管理</h1>
      <p class="text-muted">JOSP 系列项目可复用的页面模板</p>
    </header>

    <div class="grid">
      <article v-for="tpl in templates" :key="tpl.name" class="card template-card">
        <div class="card-head">
          <h3>{{ tpl.name }}</h3>
          <span class="tag">{{ tpl.stack }}</span>
        </div>
        <p class="text-muted">{{ tpl.description }}</p>
        <p class="meta">包含页面：{{ tpl.pages.join(' / ') }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const templates = [
  {
    name: '中后台空白模板',
    stack: 'Nuxt 4 · @nuxt/ui v4',
    description: '带侧边栏导航的基础布局与空白页面，适合新项目起手。',
    pages: ['首页', '仪表盘']
  },
  {
    name: '数据看板模板',
    stack: 'Nuxt UI v4',
    description: '统计卡片 + 图表区域的看板首页骨架。',
    pages: ['仪表盘']
  },
  {
    name: '设置模块模板',
    stack: 'Nuxt UI v4',
    description: '常规设置 / 权限管理 / 操作日志三段式子页面结构。',
    pages: ['常规设置', '权限管理', '操作日志']
  }
]
</script>

<style scoped>
.page { padding-bottom: 64px; }
.page-header { margin-bottom: 32px; }
.page-header h1 { font-size: 32px; font-weight: 600; margin-bottom: 8px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
.template-card { display: flex; flex-direction: column; gap: 12px; }
.card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.card-head h3 { font-size: 18px; font-weight: 600; }
.tag { font-size: 12px; color: var(--color-brand); background: var(--color-bg-secondary); padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
.meta { font-size: 13px; color: var(--color-text-secondary); }
</style>
