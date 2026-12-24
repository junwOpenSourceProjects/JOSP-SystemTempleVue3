# JOSP-SystemTempleVue3

## 项目简介

JOSP-SystemTempleVue3 是一个基于 **Vue 3 + Nuxt 4 + TypeScript** 的后台管理系统模板。项目以「系统模板」为核心定位，提供一套开箱即用的中后台前端脚手架，包含：

- 基于 `@nuxt/ui` 的仪表盘布局与侧边栏导航
- 响应式的首页与仪表盘页面
-  ready-to-use 的模块结构，便于快速扩展用户管理、模板管理、系统设置等中后台常见模块

本项目旨在为 JOSP 系列系统提供统一、现代、可维护的前端工程化起点。

## 系统架构图

```mermaid
graph TD
    A[浏览器 / Browser] -->|HTTP| B[Nuxt 4 服务端渲染 + Vue 3 前端]
    B -->|API 请求| C[Nuxt Nitro Server API / 代理]
    C -->|转发| D[后端服务 Spring Boot / Node 等]
    D -->|读写| E[(MySQL / PostgreSQL 等数据库)]
    B --> F[静态资源 / assets]
```

说明：

- 前端层使用 Nuxt 4 提供的服务端渲染（SSR）与客户端路由能力。
- 页面当前使用示例数据，后续可在 `app/composables/` 或 `utils/` 中按需接入后端接口。
- 生产环境中可通过 Nuxt Nitro 代理到独立后端服务，实现前后端分离部署。

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 前端框架 | [Vue 3](https://vuejs.org/)（组合式 API + `<script setup>`） |
| 全栈框架 | [Nuxt 4](https://nuxt.com/) |
| UI 组件库 | [@nuxt/ui](https://ui.nuxt.com/) v4 |
| 类型系统 | TypeScript 6 |
| 构建工具 | Vite（Nuxt 内置） |
| 包管理器 | pnpm |
| 代码规范 | ESLint（flat config） |
| 测试框架 | Vitest + @vue/test-utils |
| 类型检查 | vue-tsc（`nuxt typecheck`） |

## 项目结构

```text
JOSP-SystemTempleVue3/
├── assets/                 # 静态资源（样式、图片等）
│   └── css/
│       └── main.css
├── layouts/                # 页面布局
│   └── default.vue         # 默认仪表盘布局（含侧边栏）
├── pages/                  # 页面路由
│   ├── index.vue           # 首页入口
│   ├── dashboard.vue       # 仪表盘
│   ├── templates.vue       # 模板管理
│   ├── users.vue           # 用户管理
│   └── settings/           # 系统设置（常规设置 / 权限管理 / 操作日志）
├── tests/                  # Vitest 组件测试
├── app.vue                 # 应用根组件
├── eslint.config.mjs       # ESLint 扁平配置
├── nuxt.config.ts          # Nuxt 配置文件
├── tsconfig.json           # TypeScript 配置（继承 .nuxt）
├── vitest.config.ts        # Vitest 配置
├── package.json            # 项目依赖与脚本
├── pnpm-lock.yaml          # pnpm 锁定文件
├── LICENSE                 # AGPL-3.0 开源协议
└── README.md               # 项目说明
```

## 启动方式

> 本项目使用 [pnpm](https://pnpm.io/) 作为包管理器。若尚未安装，请先执行 `npm install -g pnpm`。

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

默认启动地址为 `http://localhost:3000`。

### 3. 常用脚本

```bash
pnpm build      # 生产构建
pnpm generate   # 静态站点生成
pnpm preview    # 预览生产构建
pnpm lint       # ESLint 代码检查
pnpm typecheck  # vue-tsc 类型检查（nuxt typecheck）
pnpm test       # Vitest 单元测试
```

### 环境变量（可选）

如需自定义后端接口地址，可在项目根目录创建 `.env` 文件：

```env
NUXT_PUBLIC_BASE_URL=/api
```

## 开源协议

本项目采用 [GNU Affero General Public License v3.0](LICENSE)（AGPL-3.0）开源协议。

> 根据 AGPL-3.0 协议，如果您在本项目基础上进行修改并通过网络提供服务，必须公开您的源代码。详细信息请参阅 [LICENSE](LICENSE) 文件或访问 [GNU AGPL-3.0 官方文本](https://www.gnu.org/licenses/agpl-3.0.txt)。
