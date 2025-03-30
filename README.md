# 粒子冥想小程序 | Particle Meditation Mini Program

## 项目概述 | Project Overview

**中文**：
粒子冥想是一款专注于提供冥想体验的微信小程序，通过简约而美观的界面设计，结合粒子动效和音效，为用户创造沉浸式的冥想环境。小程序提供了智慧箴言展示、可调节的冥想计时器、动态粒子效果以及冥想记录功能，帮助用户在日常生活中培养正念习惯。

**English**：
Particle Meditation is a WeChat Mini Program focused on providing meditation experiences through a minimalist and beautiful interface design, combined with particle effects and sound effects to create an immersive meditation environment for users. The mini program offers wisdom quotes display, adjustable meditation timers, dynamic particle effects, and meditation recording functions to help users cultivate mindfulness habits in daily life.

## 功能特点 | Features

### 1. 智慧箴言 | Wisdom Quotes

**中文**：
- 内置40多条富有哲理的智慧箴言
- 每次打开随机展示不同箴言，启发思考
- 优雅的排版和字体设计，提供舒适的阅读体验

**English**：
- Built-in collection of over 40 philosophical wisdom quotes
- Randomly displays different quotes each time the app opens, inspiring reflection
- Elegant typography and font design for a comfortable reading experience

### 2. 冥想计时器 | Meditation Timer

**中文**：
- 预设多种冥想时长（1分钟、5分钟、10分钟、30分钟、60分钟）
- 支持左右滑动切换预设时间
- 支持上下滑动微调时间（每次±5分钟）
- 直观的时间显示和方向提示

**English**：
- Multiple preset meditation durations (1 minute, 5 minutes, 10 minutes, 30 minutes, 60 minutes)
- Supports left and right swiping to switch between preset times
- Supports up and down swiping for fine-tuning time (±5 minutes each time)
- Intuitive time display and directional guidance

### 3. 粒子动效 | Particle Effects

**中文**：
- 冥想过程中展示旋转的粒子效果，增强视觉引导
- 发送冥想记录时触发涟漪动画效果
- 粒子动效随冥想状态变化，提供视觉反馈

**English**：
- Displays rotating particle effects during meditation to enhance visual guidance
- Triggers ripple animation effects when sending meditation records
- Particle effects change with meditation states, providing visual feedback

### 4. 音效系统 | Sound System

**中文**：
- 冥想开始和结束时播放提示音效
- 发送冥想记录时播放特殊音效
- 支持在系统静音状态下播放音效

**English**：
- Plays prompt sounds at the beginning and end of meditation
- Plays special sound effects when sending meditation records
- Supports playing sound effects even when the system is muted

### 5. 冥想记录 | Meditation Records

**中文**：
- 冥想结束后可记录当前感受和体验
- "发送给宇宙"功能，营造放下执念的体验
- 本地存储历史记录，方便回顾

**English**：
- Allows recording current feelings and experiences after meditation
- "Send to the Universe" feature, creating an experience of letting go
- Local storage of history records for easy review

## 技术实现 | Technical Implementation

### 开发环境 | Development Environment

**中文**：
- 基于微信小程序开发框架
- 使用TypeScript进行开发
- 采用Component组件化开发方式
- 使用Skyline渲染引擎提升性能

**English**：
- Based on WeChat Mini Program development framework
- Developed using TypeScript
- Adopts Component-based development approach
- Uses Skyline rendering engine to enhance performance

### 核心技术 | Core Technologies

**中文**：
- **组件化设计**：采用微信小程序组件化开发模式
- **TypeScript**：使用TypeScript提供类型安全
- **音频处理**：使用InnerAudioContext实现音效播放
- **动画效果**：结合CSS动画和微信Animation API实现粒子和涟漪效果
- **触摸事件**：通过触摸事件实现时间调节功能
- **本地存储**：使用wx.setStorageSync保存冥想记录

**English**：
- **Component-based Design**: Adopts WeChat Mini Program component-based development mode
- **TypeScript**: Uses TypeScript for type safety
- **Audio Processing**: Implements sound effect playback using InnerAudioContext
- **Animation Effects**: Combines CSS animations and WeChat Animation API to implement particle and ripple effects
- **Touch Events**: Implements time adjustment functionality through touch events
- **Local Storage**: Uses wx.setStorageSync to save meditation records

### 性能优化 | Performance Optimization

**中文**：
- 音频资源预加载，减少播放延迟
- 设备平台检测，针对iOS设备优化音频播放
- 使用Skyline渲染引擎提升渲染性能
- 屏幕常亮设置，避免冥想过程中屏幕锁定

**English**：
- Audio resource preloading to reduce playback delay
- Device platform detection, optimizing audio playback for iOS devices
- Using Skyline rendering engine to improve rendering performance
- Screen always-on setting to prevent screen locking during meditation

## 项目结构 | Project Structure

```
/miniprogram
  ├── app.json          # 小程序配置文件 | Mini Program configuration file
  ├── app.ts            # 小程序入口文件 | Mini Program entry file
  ├── app.wxss          # 全局样式 | Global styles
  ├── assets/           # 静态资源 | Static resources
  │   └── sounds/       # 音效文件 | Sound effect files
  ├── components/       # 自定义组件 | Custom components
  │   └── navigation-bar/  # 导航栏组件 | Navigation bar component
  ├── pages/            # 页面文件 | Page files
  │   ├── meditation/   # 冥想页面 | Meditation page
  │   ├── history/      # 历史记录页面 | History records page
  │   ├── index/        # 首页 | Home page
  │   └── settings/     # 设置页面 | Settings page
  └── utils/            # 工具函数 | Utility functions
      └── util.ts       # 通用工具函数 | Common utility functions
```

## 安装和使用 | Installation and Usage

### 开发环境配置 | Development Environment Configuration

**中文**：
1. 安装微信开发者工具
2. 克隆项目到本地
3. 在微信开发者工具中打开项目
4. 在项目设置中开启「增强编译」和「Skyline渲染引擎」

**English**：
1. Install WeChat Developer Tools
2. Clone the project to local
3. Open the project in WeChat Developer Tools
4. Enable "Enhanced Compilation" and "Skyline Rendering Engine" in project settings

### 使用方法 | Usage Instructions

**中文**：
1. 打开小程序，进入冥想页面
2. 左右滑动时间圆盘选择冥想时长，或上下滑动微调时间
3. 点击中心区域开始冥想
4. 冥想结束后，可在文本框中记录感受
5. 点击「发送给宇宙」按钮保存记录

**English**：
1. Open the mini program and enter the meditation page
2. Swipe left or right on the time dial to select meditation duration, or swipe up and down for fine-tuning
3. Click the center area to start meditation
4. After meditation ends, you can record your feelings in the text box
5. Click the "Send to the Universe" button to save the record

## 未来计划 | Future Plans

**中文**：
- 添加更多冥想引导音频
- 实现冥想数据统计和可视化
- 增加社区功能，分享冥想体验
- 支持自定义背景音乐和粒子效果
- 增加冥想提醒和习惯养成功能

**English**：
- Add more guided meditation audio
- Implement meditation data statistics and visualization
- Add community features for sharing meditation experiences
- Support customized background music and particle effects
- Add meditation reminders and habit-forming features

## 许可证 | License

**中文**：
本项目采用MIT许可证。详见LICENSE文件。

**English**：
This project is licensed under the MIT License. See the LICENSE file for details.

---

*粒子冥想 - 让每一次呼吸都成为内心的旅程*
*Particle Meditation - Making every breath a journey within*