# API 图鉴 · 开放 API 平台

这是 [Public APIs](https://github.com/public-apis/public-apis) 的简体中文静态目录。它保留了上游条目的名称、链接、英文简介和鉴权等标注，并提供中文搜索、分类筛选、接入指南、代码复制和浏览器本地收藏。

界面采用内蒙古建筑职业技术大学官网的蓝色主调、校名校徽和校园实景，并展示“学校信息部 × 共建团队”联合共建。页头参照官网采用左侧校名标识、右侧双行链接与导航：首屏透明叠在校园大图上，滚动后收紧为蓝底固定页头，手机端提供折叠菜单。校园大图填满首屏，向下滚动后展示统计与资源目录；目录跳转会自动避让顶栏。品牌素材的原始地址和核对日期保存在 **source/brand-sources.json**。**dist/assets/campus.css** 定义主体样式，**header.css** 和 **header.js** 定义页头样式与菜单交互，团队对外名称统一设置在 **dist/assets/app.js** 顶部的 **teamName**。

**dist/assets/motion.js** 和 **motion.css** 提供校园背景缓慢推移、数据节点连线、首屏文字依次入场、统计数字滚动、滚动显现、卡片倾斜与光晕、按钮波纹、收藏反馈、弹窗开合、导航指示线及阅读进度等动效。页面顶部可暂停动效，设置保存在本机；系统开启“减少动态效果”时自动简化。背景绘制仅在首屏可见且浏览器页面活动时运行，不需要外部动画库。

校园片头由 **dist/assets/intro.js** 和 **intro.css** 实现，每次打开或刷新页面都会播放，约 4.5 秒后直接显示已准备好的页面，首屏不再执行第二次入场动画；支持立即进入、Esc 跳过和页顶重播。API 详情直达链接会在片头结束后打开对应指南。系统减少动态效果或暂停动效时，展示简短静态片头后自动进入。片头不再使用会话去重，旧链接中的 **intro=0** 参数也不会跳过。

## 打开与部署

直接双击 **dist/index.html** 可离线浏览、搜索和读教程。需要以网站方式访问时，将 **dist/** 的全部内容上传到静态站点的发布目录。详情使用页面片段链接，部署时无需配置路由重写、数据库或服务端密钥。

本地通过 HTTP 预览（在项目目录运行）：

    python -m http.server 8000 --bind 127.0.0.1 --directory dist

浏览器访问 http://127.0.0.1:8000/。网页内的“运行示例”需要联网，且只向固定的 HTTPS 读取端点发请求。部分例子可在终端执行；能否从浏览器发出跨域请求取决于服务商。收藏保存在当前浏览器。

**dist/public-apis.json** 提供同一版目录的可下载 JSON。顶层包含 meta、categories 和 entries。

## 收录与教程口径

- 上游快照：2026-11-11，[提交 88706670](https://github.com/public-apis/public-apis/blob/88706670ac0ffaad7bf3c6307747e2515f638bed/README.md)。
- 收录 53 个分类、2,394 条记录：上游表格 2,389 行，加上 APILayer 套件中未出现在其产品表格中的 5 项。保留上游表格里的同名及跨分类条目。MCP 安装指南按传输方式显示。
- 所有记录都有中文简介与接入指南。已知端点提供具体示例、参数、响应字段及参考文档；其余条目按分类、功能、协议和鉴权提供步骤，模板里的占位内容需要按文档替换。
- “实调通过”表示构建时读取了该示例预期的响应字段。其他文档示例不保证可达。鉴权、HTTPS、CORS 和可用额度以服务商最新文档为准。
- 上游目录与其许可声明一起收录，见 [MIT 许可](dist/assets/LICENSE.public-apis.txt)。各服务、数据和媒体可能采用独立许可。

## 更新快照

1. 将目标提交的 README 放在 **source/README.upstream.md**，同时更新 **source/snapshot.json** 中的提交与日期，并保留上游许可。
2. 如上游增加类别，在 **source/categories.tsv** 中增加中文名称、关键词和接入提示。把新简介的中文译文加入 **source/zh-CN.json**；可选的 **python scripts/localize.py** 会将尚未翻译的公开说明交给 Google 翻译。重点条目可在 **source/zh-overrides.json** 修订。
3. 在 **source/examples.json** 中维护示例。**python scripts/catalog.py --list** 可查看条目 ID。**python scripts/verify-examples.py** 检查示例 URL 和预期字段；实调失败时保留文档示例并去掉已验证标记。
4. 运行 **python scripts/catalog.py** 重新生成目录，随后运行 **python scripts/catalog.py --check** 和 **node --check dist/assets/app.js**。
