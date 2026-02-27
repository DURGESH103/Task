# 🚀 Quick Start Guide

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React Navigation (native, stack, bottom-tabs)
- React Native Reanimated v3
- React Native Gesture Handler
- React Native SVG
- React Native Linear Gradient
- Zustand
- And more...

## Step 2: iOS Setup (Mac only)

```bash
cd ios
pod install
cd ..
```

## Step 3: Run the App

### For iOS:
```bash
npm run ios
```

### For Android:
```bash
npm run android
```

## 🎨 What You'll See

1. **Splash Screen** - Beautiful animated gradient splash
2. **Home Dashboard** - Your productivity overview
3. **Tasks Screen** - Manage your tasks with swipe gestures
4. **Analytics** - Track your productivity
5. **Profile** - User stats and settings

## 🎯 Key Interactions

- **Swipe Left** on task → Delete
- **Swipe Right** on task → Complete
- **Tap Checkbox** → Toggle completion
- **Tap FAB (+)** → Add new task (ready for implementation)
- **Toggle Dark Mode** → Profile > Settings

## 🔧 Troubleshooting

### Clear Cache
```bash
npm start -- --reset-cache
```

### Clean Android Build
```bash
cd android && ./gradlew clean && cd ..
```

### Clean iOS Build
```bash
cd ios && pod deintegrate && pod install && cd ..
```

## 📱 Test on Device

### iOS:
1. Open `ios/LumiTask.xcworkspace` in Xcode
2. Select your device
3. Click Run

### Android:
1. Enable USB debugging on your device
2. Connect via USB
3. Run `npm run android`

## 🎉 You're Ready!

The app is fully functional with:
- ✅ Task management
- ✅ Dark mode
- ✅ Smooth animations
- ✅ Analytics dashboard
- ✅ Profile management

Enjoy building with LumiTask! 🌟
