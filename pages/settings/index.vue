<template>
  <div class="page">
    <header class="page-header">
      <h1 class="font-display">常规设置</h1>
      <p class="text-muted">系统基础信息与展示偏好</p>
    </header>

    <div class="card">
      <dl class="settings-list">
        <div class="row">
          <dt>系统名称</dt>
          <dd>JOSP 系统模板</dd>
        </div>
        <div class="row">
          <dt>默认语言</dt>
          <dd>简体中文</dd>
        </div>
        <div class="row">
          <dt>时区</dt>
          <dd>Asia/Shanghai (GMT+8)</dd>
        </div>
        <div class="row">
          <dt>后端 API 地址</dt>
          <dd>http://localhost:8081/api</dd>
        </div>
      </dl>
      <p class="text-muted hint">接入真实后端后，在此处提供可保存的表单即可。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>

<style scoped>
.page { padding-bottom: 64px; }
.page-header { margin-bottom: 32px; }
.page-header h1 { font-size: 32px; font-weight: 600; margin-bottom: 8px; }
.settings-list { display: flex; flex-direction: column; }
.row { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 16px 0; border-top: 1px solid var(--color-border-light); }
.row:first-child { border-top: none; padding-top: 0; }
.row dt { color: var(--color-text-muted); font-size: 14px; }
.row dd { font-size: 14px; }
.hint { margin-top: 16px; font-size: 13px; }
</style>
