# AGENTS.md

This guide helps AI agents work effectively in this WeChat Mini Program codebase.

## Project Overview

A TypeScript-based WeChat Mini Program with meditation and journaling features. Developed through WeChat Developer Tools IDE. Target audience is non-technical users, so comments and communication must be in Chinese with simple language.

## Build/Lint/Test Commands

This is a WeChat Mini Program project. Development is done through WeChat Developer Tools IDE.

### Compilation
- TypeScript compilation is handled automatically by WeChat Developer Tools with the "typescript" plugin
- No npm build scripts are configured
- Project uses WeChat's built-in compilation system
- To compile: Open project in WeChat Developer Tools and click "Compile"

### Type Checking
- Strict TypeScript mode is enabled
- Type checking runs automatically during development in WeChat Developer Tools
- Run `tsc --noEmit` manually to check types (if TypeScript is installed globally)

### Testing
- No test framework is currently configured
- No test files exist in the project
- Manual testing: Use WeChat Developer Tools simulator and test on real devices
- For new features, consider adding unit tests for utility functions

### Linting
- No ESLint or Prettier is configured
- Code style is enforced manually (see guidelines below)

## Code Style Guidelines

### TypeScript Configuration
The tsconfig.json enables strict mode with these options:
- **strict**: true (enables all strict type checking)
- **noImplicitAny**: true
- **strictNullChecks**: true
- **noImplicitThis**: true
- **noImplicitReturns**: true
- **strictPropertyInitialization**: true
- **noUnusedLocals**: true
- **noUnusedParameters**: true
- **noFallthroughCasesInSwitch**: true

### Indentation and Formatting
- **Indentation**: 2 spaces (configured in project.config.json)
- **Line endings**: LF (Unix-style)
- **Encoding**: UTF-8
- Use spaces, never tabs

### Import Style
- Use ES6 import/export syntax for local modules
- Relative paths for imports within project: `'../../utils/util'`
- WeChat API types are accessed via `WechatMiniprogram` namespace
- Example:
  ```typescript
  import { formatTime } from '../../utils/util'
  ```

### Naming Conventions
- **Variables/Functions**: camelCase (e.g., `currentWisdom`, `formatTime`)
- **Constants**: SCREAMING_SNAKE_CASE for global constants, camelCase for local
- **Interfaces/Types**: PascalCase with 'I' prefix (e.g., `IAppOption`)
- **Private Methods**: Underscore prefix (e.g., `_showChange`)
- **Event Handlers**: Descriptive names like `onChooseAvatar`, `bindViewTap`
- **File Names**: Lowercase with hyphens (e.g., `navigation-bar.ts`, `meditation.ts`)

### Component Structure
WeChat Component() constructor with this structure:
```typescript
Component({
  options: { multipleSlots: true },
  properties: { /* props with type and value */ },
  data: { /* component state */ },
  lifetimes: { attached() {}, detached() {} },
  methods: { /* public methods */ },
  observers: { /* property observers */ }
})
```

### Type Annotations
- Always add type annotations to function parameters
- Use `any` sparingly - prefer proper types
- Use WeChat API types from `WechatMiniprogram` namespace
- Define inline types with `as` when needed:
  ```typescript
  timer: null as any
  particles: [] as Array<{rotation: number, distance: number}>
  ```

### Error Handling
- Use try-catch blocks for critical operations
- Log errors with `console.error()`
- Show user-friendly messages with `wx.showToast()` using `icon: 'none'`
- Implement success/fail callbacks for all WeChat API calls:
  ```typescript
  wx.login({
    success: res => { console.log(res.code) },
    fail: err => { console.error('Login failed:', err) }
  })
  ```

### Data Updates
- **Always use `this.setData()`** for component data updates
- Update nested properties with dot notation: `"userInfo.avatarUrl": avatarUrl`
- Spread operator (`...`) is forbidden in setData
- Use `.concat()` for array updates, not push:
  ```typescript
  const history = this.data.journalHistory.concat([newEntry])
  this.setData({ journalHistory: history })
  ```

### WeChat API Usage
- Use `wx.*` APIs for WeChat functionality
- Check feature availability with `wx.canIUse()` before use
- Common APIs:
  - `wx.navigateTo()` for page navigation
  - `wx.setStorageSync()` / `wx.getStorageSync()` for storage
  - `wx.createInnerAudioContext()` for audio playback
  - `wx.createAnimation()` for animations

### Comment Style
- **All comments must be in Chinese**
- Explain what each code section does in simple terms
- Add inline comments for complex logic
- Comment each data property with its purpose
- Use clear section markers (e.g., "// 事件处理函数")

### Audio Handling
- Preload audio with `wx.createInnerAudioContext()`
- Set `obeyMuteSwitch: false` to ignore system mute
- Use `speakerOn: true` for speaker playback
- Handle errors with `onError()` callback
- Clean up audio contexts in `detached()` lifecycle

### Animation
- Use `wx.createAnimation()` for programmatic animations
- Set duration and timing function
- Chain steps with `.step()` and export with `.export()`
- Apply to data for reactivity

## Important Notes from AI RULES

### Communication Requirements
- Always use Chinese for all communication and comments
- Use simple, accessible language (audience is non-technical)
- Explain technical concepts with real-life examples

### Development Workflow
1. **Read README.md first** to understand project context
2. **For coding tasks**:
   - Plan before implementing
   - Follow SOLID principles
   - Add clear comments for each module
   - Add monitoring/logging for debugging
3. **After completion**: Document lessons learned in README.md

### Code Quality
- Every line should have a clear comment explaining its purpose
- Make comments easy to understand for non-programmers
- Avoid over-engineering - use simple, effective solutions
- Be proactive - don't wait for user reminders
