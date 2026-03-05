# 个人作品集网站

基于 React + TypeScript + Vite + Tailwind CSS 构建的现代化个人作品集网站。

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 快速的构建工具
- **Tailwind CSS** - 样式框架
- **Framer Motion** - 动画效果

## 项目结构

```
portfolio/
├── src/
│   ├── components/       # React 组件
│   │   ├── Header.tsx   # 顶部导航栏
│   │   ├── Hero.tsx     # 首页主展示区
│   │   ├── About.tsx    # 关于我
│   │   ├── Projects.tsx # 项目展示
│   │   ├── Contact.tsx  # 联系方式
│   │   └── Footer.tsx   # 页脚
│   ├── data/            # 数据文件
│   │   ├── projects.ts  # 项目数据
│   │   └── skills.ts    # 技能数据
│   ├── App.tsx          # 主应用组件
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── public/              # 静态资源
├── index.html           # HTML 入口
├── package.json         # 项目配置
├── vite.config.ts       # Vite 配置
├── tailwind.config.js   # Tailwind CSS 配置
└── tsconfig.json        # TypeScript 配置
```

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看网站

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 自定义配置

### 修改个人信息

1. 编辑 `src/components/Hero.tsx` 修改标题和简介
2. 编辑 `src/components/About.tsx` 修改个人介绍
3. 编辑 `src/components/Contact.tsx` 修改联系方式

### 修改项目数据

编辑 `src/data/projects.ts` 文件：

```typescript
export const projects = [
  {
    id: 1,
    name: "项目名称",
    description: "项目描述",
    image: "/project-image.jpg",
    techStack: ["技术1", "技术2", "技术3"],
    link: "https://github.com/username/project",
  },
  // 添加更多项目...
];
```

### 修改技能数据

编辑 `src/data/skills.ts` 文件：

```typescript
export const skills = [
  { name: "React", level: 90 },
  { name: "TypeScript", level: 85 },
  // 添加更多技能...
];
```

### 自定义主题颜色

编辑 `tailwind.config.js` 文件：

```javascript
theme: {
  extend: {
    colors: {
      dark: {
        background: '#0a0a0a',  // 背景色
        text: '#ffffff',        // 文字颜色
        card: '#1a1a1a',        // 卡片背景色
      },
    },
  },
}
```

## 特性

- ✅ 深色主题
- ✅ 响应式设计（移动端适配）
- ✅ 平滑滚动动画
- ✅ 渐变色强调
- ✅ 组件化开发
- ✅ TypeScript 类型检查
- ✅ 性能优化（图片懒加载）

## 开发建议

1. 所有组件都使用函数式组件 + Hooks
2. 使用 Tailwind CSS 编写样式
3. 保持组件可复用性
4. 添加代码注释
5. 遵循 PEP 8 代码风格

## 注意事项

- 保持设计简洁，不要过度设计
- 确保所有链接可点击
- 图片使用懒加载
- 定期更新项目数据

## 许可证

ISC
