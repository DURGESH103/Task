# 🌟 LumiTask - Premium Task Management App

A production-ready React Native CLI task management application featuring soft neumorphism and modern glassmorphism aesthetics.

## ✨ Features

- 🎨 **Premium UI/UX** - Soft neumorphism + glassmorphism design
- 🌓 **Dark Mode** - Full dark mode support
- 📊 **Analytics Dashboard** - Track productivity with beautiful charts
- ✅ **Smart Task Management** - Swipe gestures, priority tags, categories
- 🎯 **Progress Tracking** - Circular progress indicators and streak tracking
- 🔔 **AI Insights** - Smart productivity suggestions
- ⚡ **60fps Animations** - Smooth micro-interactions using Reanimated v3
- 📱 **Cross-Platform** - iOS and Android support

## 🛠 Tech Stack

- **React Native CLI** 0.73.6
- **TypeScript**
- **React Navigation v6** - Native stack & bottom tabs
- **React Native Reanimated v3** - High-performance animations
- **React Native Gesture Handler** - Touch interactions
- **React Native SVG** - Charts and graphics
- **Zustand** - Lightweight state management
- **React Native Linear Gradient** - Gradient effects

## 📋 Prerequisites

- Node.js >= 18
- npm or yarn
- React Native development environment setup
  - For iOS: Xcode 12+, CocoaPods
  - For Android: Android Studio, JDK 11+

## 🚀 Installation

### 1. Install Dependencies

```bash
cd LumiTask
npm install
# or
yarn install
```

### 2. iOS Setup

```bash
cd ios
pod install
cd ..
```

### 3. Android Setup

No additional setup required. Gradle will handle dependencies.

## 🏃 Running the App

### iOS

```bash
npm run ios
# or
yarn ios
```

### Android

```bash
npm run android
# or
yarn android
```

### Start Metro Bundler

```bash
npm start
# or
yarn start
```

## 📱 Screens

### 1. Splash Screen
- Animated gradient background
- Smooth fade + scale transitions
- Auto-navigation to main app

### 2. Home Dashboard
- Personalized greeting
- Today's progress summary card
- Quick action grid (Tasks, Goals, Analytics, Focus Mode)
- AI-powered insights
- Floating action button (FAB)

### 3. Tasks Screen
- Horizontal calendar date picker
- Active and completed task sections
- Swipe left to delete
- Swipe right to complete
- Animated task cards with priority badges
- Empty state with illustration

### 4. Analytics Screen
- Weekly task completion chart
- Circular productivity indicator
- Streak and focus time stats
- AI insights for peak performance

### 5. Profile Screen
- User avatar with gradient background
- Stats grid (completed tasks, streak, productivity)
- Achievement badges
- Settings (dark mode toggle, notifications)
- Edit profile and sign out options

## 🎨 Design System

### Color Palette

**Light Mode:**
- Primary: `#2563EB` → `#1E40AF` (gradient)
- Secondary: `#60A5FA`
- Accent: `#C4B5FD`
- Success: `#34D399`
- Background: `#F8FAFC`

**Dark Mode:**
- Background: `#0F172A`
- Surface: `#1E293B`
- Elevated: `#334155`

### Typography
- Modern sans-serif style (Inter/SF Pro inspired)
- Sizes: H1 (32px), H2 (24px), H3 (20px), Body (16px), Caption (14px), Small (12px)

### Spacing
- 8px grid system
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, xxl: 48px

### Border Radius
- sm: 12px, md: 16px, lg: 24px, xl: 28px, full: 9999px

## 🎭 Animations

All animations use `react-native-reanimated` for 60fps performance:

- **Button Press**: Scale 0.97 + glow pulse
- **Checkbox**: Smooth path draw animation
- **Card Elevation**: Press feedback
- **Page Transitions**: Slide + fade
- **Task Completion**: Subtle effects
- **FAB**: Ripple + rotation animation

Easing: `cubic-bezier(0.22, 1, 0.36, 1)`
Duration: 250-350ms

## 📂 Project Structure

```
LumiTask/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── NeumorphicCard.tsx
│   │   ├── TaskCard.tsx
│   │   ├── FAB.tsx
│   │   └── CircularProgress.tsx
│   ├── screens/          # App screens
│   │   ├── SplashScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── TasksScreen.tsx
│   │   ├── AnalyticsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/       # Navigation configuration
│   │   └── index.tsx
│   ├── store/           # Zustand state management
│   │   └── index.ts
│   ├── theme/           # Design system
│   │   ├── colors.ts
│   │   └── index.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   └── utils/           # Utility functions
├── android/             # Android native code
├── ios/                 # iOS native code
└── App.tsx             # App entry point
```

## 🔧 Configuration

### Disable New Architecture

The app is configured to use the old architecture for maximum compatibility:

**Android** (`android/gradle.properties`):
```properties
newArchEnabled=false
```

**iOS**: No additional configuration needed.

### Reanimated Plugin

Babel is configured with the Reanimated plugin (`babel.config.js`):
```javascript
plugins: ['react-native-reanimated/plugin']
```

## 🎯 Key Features Implementation

### State Management (Zustand)
- Global app state
- Theme toggle
- Task CRUD operations
- User data and analytics

### Gesture Handling
- Swipe to delete/complete tasks
- Pull to refresh (ready for implementation)
- Drag & reorder (ready for implementation)

### Navigation
- Custom floating bottom tab bar
- Smooth screen transitions
- Type-safe navigation with TypeScript

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Reanimated Issues
Make sure the Reanimated plugin is the last item in your Babel plugins array.

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🙏 Credits

Designed and developed with ❤️ using modern React Native best practices.

Inspired by: Apple Design, Linear, Calm App, and Tesla UI.

---

**Note**: This is a production-ready application. All dependencies are stable and compatible with React Native 0.73.6. No Expo, no experimental features, no TurboModules.
