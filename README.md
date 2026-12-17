# 雌雄 · 歌曲二选一

WARRIOR OF MIGHT — Showdown。剧迷制作的离线 H5 双版本 v0.2.3，适配小红书小工具。

## 预览和打包

直接打开 app/index.html，或在仓库根目录运行 `python3 -m http.server 8080 -d app` 后访问 http://localhost:8080 。无需 npm 安装。运行 `node test.cjs` 测试，再运行 `python3 build.py` 生成发布 ZIP 和单文件离线预览。仅上传发布 ZIP，入口位于压缩包根目录。

## 玩法

首页按钮切换版本，或使用 ?v=1、?v=2 直达。访问 #icons 查看动态图标表。两轮独立存档。

一轮 30 首，15 场初选、1 次特赦、15 场淘汰，共 31 次。保留 M23，排除返场。二轮 29 首随机抽签，一首轮空，14 场初选后从全部落选者中自主特赦一首。十六强至决赛共 15 场，合计 30 次选择。支持撤销及本地续玩。冠军号外可填 ID 并导出 1080 × 1440 PNG，署名只用于本次绘制。

## 维护

- main 保存可交付版本，develop 用于后续迭代。测试通过后再合并，变更记入 CHANGELOG.md。
- app/songs.js 以 catalog 固定图标索引，orders 分别映射两轮曲号，歌词来自一轮剧本，M09 rep. 暂取 M07 后段，待二轮歌词核对。更新曲目需同步图标顺序、字体字集和长标题换行。
- app/game.js 管理抽签和进度回放。app/app.js 管理交互。app/card.js 绘制号外并调用保存接口。
- 字号最低 12px，辅助信息 14px，正文 16px，竖排曲名按长度 28–64px 并适配屏高。M01 从右往左双列排印。
- app/stage-icons.js 为 12 首曲目绘制定制 SVG，动态对决、图标表和冠军卡共用同一组图标。
- Kubai Icons 线性图标与动画取自 https://github.com/kubai087/kubai-icons 的 icons-line、line.js 及 line-motion.js，离线整合于 app/kubai.js，见 assets/MIT.txt。马善政毛笔楷书来自 google/fonts，子集见 assets/brush.woff 与 OFL.txt。
- 参考 giantpuppy/sondheim-showdown。海报与唱词归各权利人所有，项目未包含完整剧本。对外推广前请确认素材使用许可。

## 发布前验证

在小红书创服模拟器及 Android、iOS 检查首屏安全区、M01 双列、M09 英文、特赦撤销、轮空和特赦夺冠、署名、保存权限拒绝与重试。保存优先使用 xhs.miniTool，普通浏览器下载 PNG，另提供查看大图入口。平台文档 https://miniapp-sandbox.xiaohongshu.com/minitool/guide/docs/getting-started
