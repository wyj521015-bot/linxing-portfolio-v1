# Linxing / Lx 个人网站

一个基于 React、Vite、TypeScript、Tailwind CSS、Framer Motion 和 Lucide React 的中英双语个人名片与作品集网站。

## 内容模块

- Hero：电商运营、达人商务BD与 AI Agent 工作流定位。
- About：电商平台经历、抖音实战与 AI 副业探索。
- 核心能力：抖音电商、达人BD、多平台运营、AI 工作流和内容实验。
- 经历亮点：GMV、商品卡、达人合作、短视频、京东与拼多多经历。
- 项目与实践：抖音增长、达人BD工作流、AI 副业作战室和 Hermes 多 Agent 工作流。
- 真实项目片段：四个可替换的截图占位卡片与业务数据脱敏说明。
- 联系方式：邮箱、微信、X / Twitter、小红书 / 抖音的双语占位入口。

## 启动开发环境

首次打开项目时，在项目根目录安装依赖：

```bash
npm install
```

启动本地开发服务：

```bash
npm run dev
```

浏览器打开：<http://127.0.0.1:5173/>

## 构建生产版本

先执行 TypeScript 检查和生产构建：

```bash
npm run typecheck
npm run build
```

构建文件会生成到 `dist/`。在本地检查生产版本：

```bash
npm run preview
```

浏览器打开：<http://127.0.0.1:4173/>

项目暂未配置 ESLint，因此没有 `npm run lint`。当前使用 TypeScript 严格检查作为静态代码检查，不额外引入 lint 依赖。

## 内容维护位置

- `src/content.ts`：主要中英文文案、标签、能力、经历、项目、案例卡片和联系方式数据。
- `src/Portfolio.tsx`：页面模块、导航、语言切换和动画交互。
- `src/index.css`：颜色、排版、卡片、响应式和视觉细节。
- `public/assets/`：Hero 与项目卡片图片素材。

网站默认显示中文，可通过右上角的 `中 / EN` 切换语言。手机端导航通过右上角菜单按钮展开。

## 替换真实联系方式

当前联系方式全部是占位内容，不包含邮箱、微信号或社交主页链接。

1. 在 `src/content.ts` 中找到 `contactChannels`，替换对应的中英文显示内容。
2. 邮箱、X / Twitter、小红书或抖音需要可点击链接时，在确认真实地址后，再为对应项目补充链接字段。
3. 在 `src/Portfolio.tsx` 的 `EditorialContact` 中将对应展示项改为链接，并仅在真实联系地址存在时启用“联系我”按钮。
4. 微信二维码属于个人资料，不要直接提交未脱敏原图；确认公开范围后再添加。

如果暂时不公开联系方式，保留现在的占位文案和禁用按钮即可。

## 替换项目截图

案例截图目前使用 4 个明确的占位卡片，没有使用假截图。

1. 将经过脱敏的真实截图放入 `public/assets/case-snapshots/`。该目录可在首次添加截图时创建。
2. 使用清晰、稳定的英文文件名，例如 `douyin-product-card.webp`。
3. 在 `src/content.ts` 的 `caseSnapshotCards` 中补充对应素材路径和替代文本。
4. 在 `src/Portfolio.tsx` 的 `EditorialCaseSnapshots` 中用真实图片替换当前占位区域。
5. 替换后同时检查中文、英文、桌面端和移动端，不要删除业务数据脱敏说明。

## 中英文文案维护

- 主要页面文案集中在 `src/content.ts`，每条内容均使用 `zh` 和 `en` 两个字段。
- 少量界面辅助文案和图片替代文本位于 `src/Portfolio.tsx`。
- 修改中文时应同步检查英文，避免两种语言的信息不一致。
- 页面标题会随语言切换；默认标题与 SEO description 位于 `index.html`。

## 部署前检查清单

- [ ] 所有计划公开的联系方式都是真实且经过本人确认的。
- [ ] 未公开的联系方式继续显示占位文案或“暂未公开”，相关按钮保持禁用。
- [ ] 所有项目截图都来自真实项目，并已处理客户、店铺、订单及个人敏感信息。
- [ ] `src/content.ts` 中的中文和英文内容保持一致。
- [ ] `index.html` 中的页面标题和 SEO description 仍符合当前个人定位。
- [ ] 页面内导航、外部链接和返回顶部链接均能正常使用。
- [ ] 执行 `npm run typecheck` 和 `npm run build`，两项均通过。
- [ ] 执行 `npm run preview`，检查桌面端和移动端的中文、英文页面。
- [ ] 页面无控制台错误、无横向滚动条，移动端菜单不会持续遮挡内容。
- [ ] 公开部署使用 HTTPS，并在上线后再次检查正式域名下的资源和链接。

## 部署到 Vercel

1. 登录 [Vercel](https://vercel.com/)。
2. 选择 **Add New → Project**，然后点击 **Import Git Repository**。
3. 选择已经上传到 GitHub 的个人主页仓库。
4. Framework Preset 选择 `Vite`。
5. Install Command 使用 `npm install`。
6. Build Command 使用 `npm run build`。
7. Output Directory 使用 `dist`。
8. 点击 **Deploy**。
9. 部署完成后，在正式链接重新检查桌面端、移动端、中英文切换、页面锚点、浏览器控制台以及页面标题和 SEO description。

项目使用 `package-lock.json`，因此保持使用 npm，不要切换到 pnpm 或 yarn。当前版本没有运行所需的环境变量，也不需要提交 `.env` 或 `.vercel/`。

当前发布状态和后续资料清单见 `release-notes.md`。
