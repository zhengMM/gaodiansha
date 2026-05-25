# 今天整点啥

> 随机决定今天吃什么 / 喝什么的趣味 Web App。告别选择困难，命运帮你选，AI 毒舌陪你挨骂。

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## 功能特点

- 🍜 **今天吃啥** — 20+ 美食随机抽取
- 🧋 **今天喝啥** — 20+ 饮品随机抽取
- 🎰 **老虎机动效** — Framer Motion 驱动的命运之轮动画
- 🤖 **AI 毒舌吐槽** — 每次结果附带个性化毒舌文案
- 📤 **社交分享** — 支持 Web Share API / 一键复制朋友圈文案
- 🌈 **赛博多巴胺风** — 深色模式 + 霓虹渐变 + 赛博网格背景

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **动画**: Framer Motion
- **组件**: shadcn/ui (Button, Card, Tabs, Badge)
- **Toast**: Sonner

## 项目结构

```
src/
├── app/
│   ├── api/
│   │   ├── random/eat/route.ts    # 随机吃啥 API
│   │   ├── random/drink/route.ts  # 随机喝啥 API
│   │   └── roast/route.ts         # 毒舌文案 API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/              # shadcn 组件
│   ├── BackgroundEffects.tsx
│   ├── Header.tsx
│   ├── RandomPicker.tsx
│   ├── ResultCard.tsx
│   ├── RoastBubble.tsx
│   └── ShareButton.tsx
├── lib/
│   ├── data/            # Mock 数据
│   └── utils.ts
└── types/
    └── index.ts
```

## 快速开始

### 环境要求

- Node.js 18.17+
- npm / yarn / pnpm

### 安装与运行

```bash
# 进入项目目录
cd suibianxuan

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)

### 其他命令

```bash
npm run build   # 生产构建
npm run start   # 启动生产服务
npm run lint    # 代码检查
```

## API 说明

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/random/eat` | GET | 随机返回一道美食 + 毒舌文案 |
| `/api/random/drink` | GET | 随机返回一杯饮品 + 毒舌文案 |
| `/api/roast` | POST | 根据 `{ category, name, tags }` 生成毒舌文案 |

### 示例响应

```json
{
  "success": true,
  "data": {
    "item": {
      "id": "f1",
      "name": "麻辣火锅",
      "emoji": "🍲",
      "tags": ["重口", "社交"],
      "vibe": "热辣上头"
    },
    "roast": "选这个？你昨天不是还说要减肥吗...",
    "category": "eat",
    "timestamp": "2026-05-25T12:00:00.000Z"
  },
  "message": "今日吃啥已锁定"
}
```

## License

MIT
