# yangfa 的 AI 实践笔记

这是一个个人博客。文章用 Markdown 写，网站是纯静态页面，适合放到 Cloudflare Pages。

你不需要会写代码。日常只需要：复制模板、改文字、保存、提交到 GitHub。Cloudflare 会自动重新发布。

当前站点地址（占位）：<https://blog-yangfa.pages.dev>

---

## 项目里有什么

```
blog/
├── README.md                 你正在看的说明
├── astro.config.mjs          站点地址只改这里
├── package.json              依赖和常用命令
├── package-lock.json         锁定依赖版本，请一起提交
├── .node-version             告诉 Cloudflare 使用 Node 22
├── templates/
│   └── post-template.md      写新文章时复制这个模板
├── public/                   不会被加工的静态文件（图标、分享图等）
├── src/
│   ├── consts.ts             站点标题、简介、社交链接
│   ├── content.config.ts     文章字段规则
│   ├── content/blog/         所有文章都放这里
│   ├── pages/                首页、列表、关于、404 等页面
│   ├── layouts/              页面共用外壳
│   ├── components/           页头、页脚、文章卡片等
│   └── styles/               全站样式
└── dist/                     构建后生成，不要手改，也不用提交
```

---

## 如何新增一篇文章

1. 打开 `templates/post-template.md`，复制全部内容。
2. 在 `src/content/blog/` 里新建一个文件。
   - 文件名用英文、数字和短横线，例如 `my-first-note.md`
   - 文件名会变成网址：`/blog/my-first-note`
   - 也可以用 `.mdx`，一般用 `.md` 就够了
3. 把模板粘贴进去，改标题、日期和正文。
4. 先保持 `draft: true`。自己看过没问题后，改成 `draft: false`。
5. 保存并提交到 GitHub。如果已经接好 Cloudflare Pages，稍等片刻网站就会更新。

### 文章开头这些字段是什么意思

每篇文章最上方有一块用 `---` 包起来的信息，叫 front matter：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题 |
| `description` | 是 | 一两句摘要，会出现在列表和搜索结果里 |
| `pubDate` | 是 | 发布日期，格式 `YYYY-MM-DD` |
| `updatedDate` | 否 | 更新日期。没改过可以不写，或把那一行删掉 |
| `tags` | 是 | 标签列表，每个标签前面有 `- ` 和空格 |
| `draft` | 否 | `true` 是草稿，`false` 是发布。不写则当作已发布 |
| `heroImage` | 否 | 封面图。把图片放到文章旁边，再写成 `heroImage: ./cover.jpg` |

注意：

- 冒号后面要有一个空格，例如 `title: 我的标题`
- 标签至少保留 `tags:`，没有标签就写 `tags: []`
- 不要改字段的英文名

---

## 草稿怎么用

- `draft: true`：文章还在仓库里，但**不会**出现在首页、文章列表、标签页、RSS 和网站地图。
- `draft: false`：正式发布。
- 仓库里已经放了一篇 `draft-example.md`，用来演示草稿。你可以留着对照，也可以删掉。

本地预览时，草稿默认也不会生成页面。这是为了和上线结果保持一致。

---

## 本地预览（可选）

如果电脑已经安装 Node.js 22：

```bash
npm install
npm run dev
```

浏览器打开命令行里给出的本地地址。改文章后页面会自动刷新。

看正式构建结果：

```bash
npm run build
npm run preview
```

`npm run build` 成功后，会生成 `dist` 文件夹。Cloudflare Pages 用的也是这一步。

---

## 部署到 Cloudflare Pages

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages**。
2. 创建应用，选择 **Pages**，连接这个 GitHub 仓库。
3. 构建设置按下面填写：

| 设置项 | 填写 |
| --- | --- |
| Framework preset（框架预设） | Astro |
| Build command（构建命令） | `npm run build` |
| Build output directory（输出目录） | `dist` |
| Root directory（根目录） | 留空，或 `/` |
| Node.js 版本 | 使用仓库里的 `.node-version`（22） |

4. 保存并部署。成功后会得到一个 `*.pages.dev` 地址。

### 绑定自己的域名之后

站点正式地址只写在一个地方：`astro.config.mjs` 里的 `SITE_URL`。

现在是占位值：

```js
const SITE_URL = 'https://blog-yangfa.pages.dev';
```

绑定自定义域名后，把它改成 `https://你的域名`，再提交一次。规范链接、网站地图、RSS 和分享卡片都会跟着更新。

---

## 以后可能会改的地方

- 网站标题、一句话介绍、X 和 GitHub 链接：`src/consts.ts`
- 「关于我」页面：`src/pages/about.astro`（目前是测试页）
- 示例文章：`src/content/blog/` 里带有「测试内容」标记的文章，可改可删

测试文章和关于页都是为了先把网站跑通，不代表最终对外文案。
