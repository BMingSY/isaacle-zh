# 数据来源

本项目使用[以撒的结合中文维基](https://isaac.huijiwiki.com/wiki/首页)社区维护的两张数据表，由 [scy114/isaac-seed-seeker 保存的 MediaWiki 修订快照](https://github.com/scy114/isaac-seed-seeker/tree/95db69fb1e6403e859ba285559ec7bcc819fa913/data/catalog/sources)生成。快照内两表均标记为 CC0-1.0。

- [Data:Item.tabx](https://isaac.huijiwiki.com/wiki/Data%3AItem.tabx) 修订 169621，2026-08-01。编号、中英文名称、旧译、拾取提示与属性。
- [Data:ItemKeywords.tabx](https://isaac.huijiwiki.com/wiki/Data%3AItemKeywords.tabx) 修订 169298，2026-07-23。别称、拼音索引。部分俗称由本项目补充，全拼与首字母另用 pinyin-pro 生成。
- Wiki 的 c 表示道具，t 表示饰品。版本与实时页面可能存在差异。别称可在 tools/build.cjs 的 add 表中补充。

运行时不访问 Wiki。需重建时使用 Node.js 22+、curl 和 npm，在项目根目录运行 `npm install --no-save pinyin-pro@3`，再运行 `node tools/build.cjs` 和 `node search.test.cjs`。请保留来源并检查数据版本变化。

这是非官方爱好者项目，游戏名称和相关权利归原权利人所有。
