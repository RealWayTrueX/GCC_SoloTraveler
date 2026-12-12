# 🌍 AUH Travel Atlas - GitHub Pages 发布指南

## ✅ 文件已准备完毕

**交互式旅行全景地图** 已生成并提交到本仓库的 `docs/index.html`。

## 🚀 启用 GitHub Pages（3步）

### 步骤 1: 进入 Settings
访问仓库：https://github.com/RealWayTrueX/GCC_SoloTraveler
点击顶部菜单栏的 **Settings**

### 步骤 2: 配置 Pages
1. 左侧边栏找到 **Pages** 选项
2. 在 **Build and deployment** 部分：
   - **Source** 选择：`Deploy from a branch`
   - **Branch** 选择：`main` / `docs` (选择 `main`)
   - **文件夹** 选择：`/ (root)` (改为 `/docs`)
3. 点击 **Save**

### 步骤 3: 等待部署
GitHub 会自动在 30 秒内部署，你会看到：
```
✓ Your site is live at https://realwaytruex.github.io/GCC_SoloTraveler/
```

---

## 🎯 核心功能速览

| 功能 | 说明 |
|------|------|
| 🗺️ **交互式世界地图** | 100vh 全景地图，标注32个目的地 + 阿布扎比大本营 |
| 📍 **实时进度追踪** | 点击地图/卡片更新已去过的目的地，翡翠绿航线实时点亮 |
| 🎞️ **32张高清配图** | 每个目的地配真实 Unsplash/Wikimedia 免费图片 |
| 📋 **深度攻略弹窗** | 预算拆解、最佳月份、航司信息、签证政策、路线规划 |
| 🔍 **多维筛选** | 按等级(S/A/B/C)、状态(已去/未去)、标签、日历、关键词 |
| 💾 **本地存储** | 个人打卡笔记自动保存到浏览器，支持导出 |

---

## 💡 使用技巧

### 更新进度
点击地图上的位置或右侧面板中的勾选框，实时更新你的探索进度。
当你更新完毕，点右上角 **「💾 同步进度」** 获取代码，提交后所有访客都能看到你的最新进度！

### 自定义照片
1. 将你的照片上传到仓库的 `images/` 文件夹
2. 编辑 `docs/index.html` 中 `DESTINATIONS` 数组里对应目的地的 `img` 字段
3. 改为 `"./images/your-photo.jpg"` 并提交

### 分享你的旅行地图
发布后，你的专属链接是：
```
https://realwaytruex.github.io/GCC_SoloTraveler/
```

---

## 📝 文件结构

```
GCC_SoloTraveler/
├── docs/
│   └── index.html          ← 交互式旅行地图（主文件）
├── PAGES_SETUP.md          ← 本指南
└── README.md               ← 项目说明
```

---

## ❓ 常见问题

**Q: 页面打不开怎么办？**
A: 检查 Settings → Pages 中 Branch 是否选择 `main`，文件夹是否选择 `/docs`。

**Q: 我想用自己的域名？**
A: 在 Settings → Pages 中的 "Custom domain" 输入你的域名即可。

**Q: 本地如何预览？**
A: 在 `docs/index.html` 所在目录运行：
```bash
python3 -m http.server 8000
```
然后访问 `http://localhost:8000`

---

🌟 **现在就访问你的旅行地图吧！**
