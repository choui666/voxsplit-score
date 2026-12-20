# VoxSplit Score 乐谱编辑 SDK

[Developer documentation](https://www.voxsplit.com/developers/score) · [简体中文开发文档](https://www.voxsplit.com/zh-CN/developers/score)

由杨树云科技（深圳）有限责任公司维护，当前为公开测试版。Core 和 React Lite 按 [Apache-2.0](LICENSE) 开源。完整版 Studio 采用[独立源码许可](packages/studio/LICENSE)。

|模块|已支持|限制|
|---|---|---|
|[Core](packages/core/README.md)|新建 15 种模板、读写分部式 MusicXML、编辑命令、撤销重做、校验|需要浏览器 XML DOM。没有内置排版、播放器和音源|
|[Studio](packages/studio/README.md)|默认工作台，15 种谱型、工具栏、多谱表、歌词和记号、排版、导入导出、预览|部分记号使用文字缩写，默认使用合成音色，曲谱库和分享限本机浏览器|
|[React](packages/react/README.md)|简谱与功能简谱、和弦、多连音、变拍、反复与四种演奏记号、标题、速度、排版、预览、XML 导入导出|限单声部 C 调子集。暂不提供完整的五线谱、TAB 和打击乐界面|

从 [GitHub 测试版](https://github.com/choui666/voxsplit-score/releases/tag/v0.1.0-alpha.1) 下载三个 .tgz 文件到 React 19 项目根目录，一次安装三个包。只需 Core 时可单独安装第一个包。本版未发布到 npm。

```sh
npm install ./voxsplit-score-core-0.1.0-alpha.1.tgz ./voxsplit-score-react-0.1.0-alpha.1.tgz ./voxsplit-score-studio-0.1.0-alpha.1.tgz
```

开发环境使用 Node 24 和 npm 11。执行 `npm ci` 后用 `npm run dev` 打开[本地工作台](http://127.0.0.1:5188/)。修改包源码后运行 `npm run build`。macOS 使用本机 Chrome，Linux 先安装 Playwright Chromium。运行 `npm test` 可生成本地安装包、体积报告和浏览器验收截图。

[授权与计量](docs/licensing.md) · [使用手册](docs/usage.md) · [开发约定](docs/developer.md) · [开放范围与商业使用](docs/release.md) · [安全说明](SECURITY.md)

[验收版代码来源与功能迁移边界](docs/compatibility.md)。执行 `npm run test:studio` 验收独立完整版。轻量版保留在 [简谱入口](http://127.0.0.1:5188/?lite)。

[产品首页](http://127.0.0.1:5188/?home) · [接口检索](https://www.voxsplit.com/zh-CN/developers/score#api) · [按谱种查询记号](https://www.voxsplit.com/zh-CN/developers/score#symbols) · [升级与浏览器支持](docs/upgrade.md)
