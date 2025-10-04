# Upgrade Hub

一个基于 Vue 3 + TypeScript + Rive 动画的升级界面应用。

## 项目简介

Upgrade Hub 是一个现代化的升级界面演示项目，结合了 Vue 3 的响应式系统和 Rive 动画引擎，创建出流畅的交互式用户体验。该项目模拟了一个角色升级系统，包含等级提升、法力值管理、里程碑奖励等功能。

## 技术栈

- [Vue 3](https://v3.cn.vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，提供类型安全
- [Rive Canvas](https://rive.app/) - 实时动画引擎
- [Vite](https://vitejs.dev/) - 快速的构建工具
- [Pinia](https://pinia.vuejs.org/) - Vue 的状态管理库
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架

## 功能特性

- 响应式动画界面，使用 Rive Canvas 渲染
- 等级升级系统，包含突破机制
- 法力值管理系统
- 里程碑奖励机制
- 自适应屏幕尺寸
- 防抖优化的窗口大小调整处理
- 现代化的 UI 设计

## 项目结构

```
src/
├── assets/           # 静态资源文件
│   └── riv/          # Rive 动画文件
├── components/       # Vue 组件
├── config/           # 配置文件
├── constant/         # 常量定义
├── router/           # 路由配置
├── stores/           # Pinia 状态管理
├── utils/            # 工具函数
├── App.vue           # 根组件
└── main.ts           # 入口文件
```

## 核心概念

### 等级系统
- 包含从1级到11级的等级配置
- 每个等级都有对应的法力值上限和恢复值
- 第10级到第11级为突破等级，有特殊奖励

### 法力值系统
- 法力值用于升级操作
- 每次升级需要消耗一定数量的法力值
- 法力值可以通过游戏机制或其他方式获得

### 里程碑奖励
- 特定等级提供里程碑奖励
- 奖励包括增加法力值、解锁新功能等

## 项目设置

```sh
pnpm install
```

### 编译和热重载（开发环境）

```sh
pnpm dev
```

### 类型检查、编译和压缩（生产环境）

```sh
pnpm build
```

### 预览生产构建

```sh
pnpm preview
```

### 运行测试

```sh
pnpm test
```

### 类型检查

```sh
pnpm type-check
```

## 开发说明

1. 项目使用 `@rive-app/canvas` 库来渲染 Rive 动画
2. 动画文件存储在 `src/assets/riv/` 目录下
3. 使用 [debounce](file://c:\Users\Administrator\Desktop\zuoyi\Upgrade_Hub\src\utils\index.ts#L6-L30) 函数优化窗口大小调整时的性能
4. 通过 [getAssets](file://c:\Users\Administrator\Desktop\zuoyi\Upgrade_Hub\src\utils\LocAssets.ts#L0-L2) 工具函数加载本地资源文件
5. 状态管理使用 Pinia，在 [useUpgradeStore](file://c:\Users\Administrator\Desktop\zuoyi\Upgrade_Hub\src\stores\useUpgradeStore.ts#L7-L194) 中管理等级、法力值等核心数据

## 浏览器兼容性

- 现代浏览器（Chrome, Firefox, Safari, Edge 最新版本）
- Node.js 版本要求：^20.19.0 或 >=22.12.0

## 项目配置

- 使用 Vite 作为构建工具
- TypeScript 用于类型检查
- Tailwind CSS 用于样式处理
- Vue DevTools 插件支持开发调试