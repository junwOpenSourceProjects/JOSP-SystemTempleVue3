<template>
  <div class="page">
    <header class="page-header">
      <h1 class="font-display">操作日志</h1>
      <p class="text-muted">最近操作记录（示例数据）</p>
    </header>

    <div class="card table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>时间</th>
            <th>操作人</th>
            <th>动作</th>
            <th>结果</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="log in logs" :key="log.time + log.action">
            <td class="time">{{ log.time }}</td>
            <td>{{ log.user }}</td>
            <td>{{ log.action }}</td>
            <td>{{ log.result }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const logs = [
  { time: '2026-12-23 09:12', user: '管理员', action: '登录系统', result: '成功' },
  { time: '2026-12-23 09:20', user: '管理员', action: '更新系统设置', result: '成功' },
  { time: '2026-12-23 10:02', user: '运营同学', action: '查看模板列表', result: '成功' },
  { time: '2026-12-23 10:30', user: '只读访客', action: '访问用户管理', result: '拒绝' }
]
</script>

<style scoped>
.page { padding-bottom: 64px; }
.page-header { margin-bottom: 32px; }
.page-header h1 { font-size: 32px; font-weight: 600; margin-bottom: 8px; }
.table-wrap { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; font-size: 14px; }
.table th { text-align: left; font-weight: 500; color: var(--color-text-muted); padding: 0 12px 12px 0; white-space: nowrap; }
.table td { padding: 14px 12px 14px 0; border-top: 1px solid var(--color-border-light); }
.time { color: var(--color-text-secondary); white-space: nowrap; }
</style>
