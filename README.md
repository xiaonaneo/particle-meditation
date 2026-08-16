# 粒子冥想微信小程序

粒子冥想是一个基于微信小程序的冥想计时与随手记录工具。当前版本以单机使用为主：冥想记录保存在设备本地，不依赖服务器，也没有账号同步功能。

在微信小程序中搜索“粒子冥想”，即可使用。

## 当前功能

- **冥想计时**：支持 1 分 30 秒、5、10、15、20、30、45、60、90 和 120 分钟。
- **手势调节**：计时区域左右滑动切换相邻时长；上下滑动直接选择最短或最长时长。冥想进行中不能调节时间。
- **粒子与音效**：冥想过程中显示粒子旋转效果；开始和自然结束时播放 `assets/sounds/meditation.mp3`，保存记录时播放 `assets/sounds/ding.mp3`。
- **智慧箴言**：进入冥想页时从内置箴言列表中随机显示一条。
- **冥想记录**：输入感受后点击“发送给宇宙”，记录会保存到本地存储；历史页可查看日期、内容和时长。
- **辅助行为**：冥想页会请求保持屏幕常亮，并启用小程序分享菜单。

## 项目结构

```text
miniprogram-1/
├── miniprogram/
│   ├── pages/
│   │   ├── meditation/       # 冥想计时、粒子、音效和记录
│   │   ├── history/          # 本地历史记录
│   │   ├── index/            # 示例首页和“开始冥想”入口
│   │   └── logs/             # 框架示例：显示启动日志
│   ├── components/navigation-bar/  # 自定义导航栏
│   ├── assets/               # 字体和音频
│   ├── utils/util.ts         # 时间格式化工具
│   ├── app.json              # 页面注册和 Skyline 配置
│   └── app.ts                # 应用启动逻辑
├── project.config.json       # 微信开发者工具项目配置
├── package.json              # npm 依赖；当前没有脚本命令
└── typings/                  # 微信小程序类型声明
```

## 开发与运行

1. 安装微信开发者工具。
2. 在项目目录安装依赖：

   ```bash
   cd WeChatProjects/miniprogram-1
   npm install
   ```

3. 在微信开发者工具中打开 `WeChatProjects/miniprogram-1/`，点击“编译”。项目配置已启用 TypeScript、增强编译和 Skyline 渲染。
4. 当前没有自动化测试、Lint 或构建脚本。提交前请在模拟器及至少一台真实设备上检查计时、音频、手势、记录保存和历史页。

如环境已提供 TypeScript CLI，可运行 `npx tsc --noEmit` 做类型检查。该命令不是项目现成脚本，不能替代微信开发者工具编译验证。

## 数据与维护注意事项

- 启动日志使用 `logs` 存储键；冥想记录使用 `meditation_journal_history` 存储键，记录内容只保存在本机。
- 仓库同时存在旧版 `pages/meditation/meditation.js` 和当前 TypeScript 实现 `meditation.ts`，两套逻辑并不一致。修改功能时以 `meditation.ts` 为主；删除旧文件前应先在开发者工具中确认编译结果。
- `project.private.config.json` 是机器本地配置，不应提交个人设置或敏感信息。
- 当前仓库没有独立的许可证文件；如需开源发布，请先补充许可证并确认音频、字体和箴言内容的授权情况。
