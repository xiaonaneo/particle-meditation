# AGENTS.md

This guide helps AI agents work effectively in this WeChat Mini Program codebase.

## Build/Lint/Test Commands

This is a WeChat Mini Program built with TypeScript. Development is done through WeChat Developer Tools IDE.

### Compilation
- TypeScript compilation is handled by WeChat Developer Tools with the "typescript" plugin
- No npm build scripts are configured
- The project uses WeChat's built-in compilation system

### Type Checking
- The project uses strict TypeScript mode
- Type checking is performed by WeChat Developer Tools automatically during development
- No separate `tsc` command is configured

### Testing
- No test framework is currently configured
- No test files exist in the project
- Manual testing is done through WeChat Developer Tools simulator and real devices

### Linting
- No ESLint or other linter is configured
- Follow code style guidelines below for consistency

## Code Style Guidelines

### TypeScript Configuration
- **Strict Mode**: Enabled (strict: true)
- **Target**: ES2020
- **Module**: CommonJS
- All strict type checking options are enabled:
  - noImplicitAny: true
  - strictNullChecks: true
  - noImplicitThis: true
  - noImplicitReturns: true
  - strictPropertyInitialization: true
  - noUnusedLocals: true
  - noUnusedParameters: true
  - noFallthroughCasesInSwitch: true

### Indentation and Formatting
- **Indentation**: 2 spaces (configured in project.config.json)
- Use spaces, not tabs
- Chinese comments throughout the codebase

### Import Style
- Use ES6 import syntax for local modules
- Relative paths for imports within the project (e.g., `'../../utils/util'`)
- WeChat API types are imported from `WechatMiniprogram` namespace

### Naming Conventions
- **Variables/Functions**: camelCase (e.g., `currentWisdom`, `formatTime`)
- **Components**: Component() constructor with options object
- **Interfaces**: PascalCase with 'I' prefix (e.g., `IAppOption`)
- **Private Methods**: Underscore prefix (e.g., `_showChange`)
- **Constants**: SCREAMING_SNAKE_CASE or camelCase based on scope
- **Event Handlers**: Descriptive names like `onChooseAvatar`, `bindViewTap`
- **File Names**: Lowercase with hyphens for components/pages (e.g., `navigation-bar`, `meditation.ts`)

### Component Structure
Components use WeChat's Component() constructor with this structure:
- **properties**: Component props with type and value
- **data**: Component state
- **lifetimes**: Lifecycle hooks (attached, detached)
- **methods**: Public methods
- **observers**: Property observers (defined in properties with `observer` field)
- **options**: Component options (e.g., `multipleSlots: true`)

### Type Annotations
- Add type annotations to function parameters
- Use `any` sparingly (prefer proper types)
- Use WeChat API types from `WechatMiniprogram` namespace
- Define component data types inline using `as` assertions when needed
- Example: `timer: null as any`, `particles: [] as Array<{rotation: number, distance: number}>`

### Error Handling
- Use try-catch blocks for critical sections
- Use `console.error()` for logging errors
- Use `wx.showToast()` for user-facing errors with `icon: 'none'`
- Implement error callbacks in WeChat API calls (success/fail)
- Example:
  ```typescript
  wx.login({
    success: res => {
      console.log(res.code)
    },
  })
  ```

### Data Updates
- Use `this.setData()` to update component data
- Update nested properties with dot notation: `"userInfo.avatarUrl": avatarUrl`
- Do not use spread operator (... operator is forbidden)
- Use `.concat()` for array updates
- Example:
  ```typescript
  const history = this.data.journalHistory.concat([newJournal]);
  this.setData({ journalHistory: history });
  ```

### WeChat API Usage
- Use `wx.*` APIs for WeChat-specific functionality
- Use `wx.createInnerAudioContext()` for audio playback
- Use `wx.setInnerAudioOption()` for audio settings
- Use `wx.navigateTo()` for page navigation
- Use `wx.setStorageSync()` for synchronous storage
- Use `wx.createAnimation()` for animations
- Always check feature availability with `wx.canIUse()`

### Comment Style
- Use Chinese comments throughout the code
- Add inline comments for complex logic
- Comment each data property with its purpose
- Comment sections of methods (e.g., "事件处理函数" for event handlers)

### Audio Handling
- Preload audio files using `wx.createInnerAudioContext()`
- Set `obeyMuteSwitch: false` to ignore system mute
- Use `speakerOn: true` for speaker playback
- Handle audio errors with `onError()` callback
- Clean up audio contexts in `detached()` lifecycle

### Animation
- Use `wx.createAnimation()` for programmatic animations
- Set duration and timing function
- Chain animation steps with `.step()`
- Export with `.export()`
- Apply to data for reactivity

### Storage
- Use `wx.setStorageSync()` for synchronous storage
- Use `wx.getStorageSync()` for retrieval
- Serialize objects to JSON before storage

## Important Rules from AI RULES

### Communication
- Always use Chinese for all communication and comments
- Explain technical concepts with real-life examples
- Use simple, accessible language (audience is non-technical)

### Development Workflow
- **Phase 1**: Always read README.md first to understand project context
- **Phase 2**: For coding tasks:
  - Plan before implementing
  - Choose appropriate languages/frameworks
  - Follow SOLID principles
  - Add clear comments for each module
  - Add monitoring/logging for debugging
  - Add unit tests if applicable
  - Follow code style guidelines
- **Phase 3**: After completion, document lessons learned in README.md

### Code Comments
- Every line should have a clear comment explaining its purpose and execution principle
- Make comments easy to understand for non-programmers

### Additional Guidelines
- Be proactive - don't wait for user reminders
- Communicate unclear requirements with the user
- Avoid over-engineering - use simple, effective solutions
- Always adapt when requirements change
- Document everything thoroughly
