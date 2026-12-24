// Nuxt 页面中的 definePageMeta 宏在普通 Vue Test Utils 挂载时不存在，这里提供空实现
;(globalThis as Record<string, unknown>).definePageMeta = () => {}
