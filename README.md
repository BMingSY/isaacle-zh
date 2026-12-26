# Isaacle 中文助手

Chrome / Edge 桌面版扩展（Manifest V3）。只在 [Isaacle](https://isaacle.net/) 生效。词库随扩展提供，原站仍需联网。

## 使用

1. 下载并解压扩展，或克隆仓库。
2. 打开 `chrome://extensions` 或 `edge://extensions`，开启开发者模式，点击「加载已解压的扩展程序」，选择包含 manifest.json 的文件夹。
3. 刷新原站，将原站语言设为 English。试试 [经典模式](https://isaacle.net/classic/)、[饰品模式](https://isaacle.net/trinkets/) 或 [无限模式](https://isaacle.net/infinite/)。
4. 输入妈刀、金选、白选、madao、lhh、C114、英文或编号。点击候选或用方向键和回车。Alt 点击中文名称查看灰机 Wiki。点扩展图标切换中文、双语或原版。

输入法选词期间不自动提交。扩展只过滤原站显示的候选，图标与遮挡效果均由原站提供。关闭别称开关会停用直接的别称和旧译匹配，拼音索引仍包括 Wiki 别称。原站没有 C59、C656 两个特殊形态，插件会将其滤掉。饰品字数线索以英文名为准。

## 边界

翻译覆盖核心导航、对局、属性、候选、常见提示、统计和部分无限模式菜单。图片内文字、长篇教程、更新日志、未匹配的动态文本等可能保留英文。不会修改题目、存档或服务端。原站未来若更改元素结构或名称，请先在弹窗中切回原版。词库见 [数据说明](SOURCES.md)。

## 测试

根目录运行 `node search.test.cjs`。在 Node 22.13+ 下执行 `npm install --no-save jsdom@29` 后运行 `node tools/dom.test.cjs`，以模拟的原站候选结构验证交互。发布包无需安装依赖。
