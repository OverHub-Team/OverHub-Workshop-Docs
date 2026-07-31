# 🎮 OverHub Workshop Docs

守望先锋地图工坊（Overwatch Workshop）开发指南文档。

基于 [Fumadocs](https://fumadocs.dev) 构建的现代化文档站点，为守望先锋地图工坊创作者提供从入门到精通的中文教程、API 参考和实战案例。

## 🚀 本地开发

### 环境要求

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 9

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/KindYear/OverHub-Workshop-Docs.git
cd OverHub-Workshop-Docs

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看文档站点。

### 其他命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm start` | 启动生产服务器 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm types:check` | 运行类型检查 |

## 📁 项目结构

```
OverHub-Workshop-Docs/
├── app/                    # Next.js App Router
│   ├── (home)/             # 首页布局与页面
│   ├── docs/               # 文档布局与页面路由
│   └── api/                # API 路由（搜索、AI 聊天）
├── components/             # 自定义组件
│   ├── ai/                 # AI 搜索组件
│   └── ui/                 # UI 组件
├── content/docs/           # 📝 文档内容（MDX 文件）
│   ├── index.mdx           # 文档首页
│   └── official-intro.mdx  # 官方介绍
├── lib/                    # 工具函数与配置
│   ├── source.ts           # 内容源适配器
│   └── layout.shared.tsx   # 布局共享配置
└── source.config.ts        # Fumadocs MDX 配置
```

### 文档编写

所有文档存放在 `content/docs/` 目录下，使用 **MDX** 格式编写（Markdown + JSX）。

```mdx
---
title: 页面标题
description: 页面描述
---

## 二级标题

正文内容，支持 **粗体**、*斜体*、[链接](url) 等 Markdown 语法。

<Callout type="info">
  这是提示框组件
</Callout>

<Cards>
  <Card title="卡片标题" href="/docs/other-page">
    卡片描述内容
  </Card>
</Cards>
```

Fumadocs 内置了 `Cards`、`Card`、`Callout`、`Steps` 等组件，无需额外导入即可使用。

## 🤝 贡献指南

欢迎贡献！无论是修正错误、完善翻译、补充内容还是提出建议，都非常感谢。

### 贡献流程

1. **Fork** 本仓库
2. 创建你的特性分支：`git checkout -b feature/my-feature`
3. 做出修改并提交：`git commit -m 'feat: 添加某某功能'`
4. 推送到分支：`git push origin feature/my-feature`
5. 提交 **Pull Request**

### Commit 规范

请遵循 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/) 规范：

| 类型 | 说明 |
|------|------|
| `feat` | 新功能或新文档页面 |
| `fix` | 修复错误或 typo |
| `docs` | 文档内容更新 |
| `style` | 代码格式调整（不影响功能） |
| `refactor` | 代码重构 |
| `chore` | 构建/依赖等杂项 |

示例：

```bash
git commit -m "feat: 添加动作列表页面"
git commit -m "fix: 修正熔岩地板教程中的拼写错误"
git commit -m "docs: 补充条件判断章节"
```

### 文档编写规范

- 使用**简体中文**编写
- 标题层级：`##` 用于章节标题，`###` 用于小节
- 游戏术语尽量保留英文原名，如 Action、Condition、Event
- 代码或游戏内文本使用反引号包裹，如 `Set Status`
- 提交前运行 `pnpm build` 确保构建通过

### 问题反馈

如果你发现问题或有功能建议，请在 [Issues](https://github.com/OverHub-Team/OverHub-Workshop-Docs/issues) 中提交，请尽量提供：

- 问题的详细描述
- 复现步骤（如适用）
- 期望的结果

## 🛠 技术栈

| 技术 | 用途 |
|------|------|
| [Next.js](https://nextjs.org/) | React 框架 |
| [Fumadocs](https://fumadocs.dev) | 文档框架 |
| [Tailwind CSS](https://tailwindcss.com/) | 样式方案 |
| [Lucide](https://lucide.dev/) | 图标库 |
| [MDX](https://mdxjs.com/) | 内容格式 |
| [OpenRouter](https://openrouter.ai/) | AI 搜索 |

## 📄 License

[MIT](LICENSE)
