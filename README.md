# 墨隐山房

一间藏在山里的古风书斋 —— 纯静态个人博客，宣纸底色、墨色山水、朱砂印章，可直接托管在 GitHub Pages。

## 页面

```
index.html          卷首（水墨远山 + 文集 / 诗稿 / 关于 摘要）
essays.html         文集（全部文章列表）
poems.html          诗稿（竖排旧体诗 + 小令）
about.html          关于（自述、客问、印章）
posts/
  shan-ju.html      山居记
  ting-yu.html      听雨
  deng-gao.html     秋日登高
  ye-du.html        夜读
  zhu-cha.html      煮茶
assets/css/style.css   全部样式（含夜墨模式）
assets/js/main.js      昼夜切换 / 阅读进度 / 渐显动画
404.html            误入歧途时的去处
```

## 本地预览

直接双击 `index.html` 即可。也可以用任意静态服务器：

```bash
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 发布到 GitHub Pages

本仓库已包含 `.nojekyll`，无需构建。推送到 GitHub 后：

1. 仓库 **Settings → Pages**
2. **Source** 选择 `Deploy from a branch`
3. Branch 选 `main`，目录选 `/ (root)`，保存
4. 稍候一分钟，访问 `https://<你的用户名>.github.io/`

若仓库名为 `<用户名>.github.io`，站点根地址即为该域名。

## 换成你自己的内容

- **笔名 / 站名**：全站搜索 `江砚清`、`墨隐山房` 替换即可。
- **年份**：搜索 `丙午`（2026 年），按需替换为当前干支。
- **新文章**：复制 `posts/zhu-cha.html`，改标题、`<time>`、正文，再在 `essays.html` 里加一条列表，即可。
- **配色**：`assets/css/style.css` 顶部 `:root` 中调整 `--paper`（纸色）、`--ink`（墨色）、`--cinnabar`（朱砂）。
- **邮箱**：`about.html` 中的 `shanfang@example.com` 换成你的真实地址。
- **图片**：`assets/img/og-poster.png` 是社交平台分享卡片，可自行替换。

## 许可

文字与图片版权归作者所有；样式与结构可自由改动自用。
