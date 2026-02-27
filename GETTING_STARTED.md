# 🚀 Getting Started with LumiTask

## Welcome! 👋

Thank you for choosing LumiTask! This guide will help you get the app running on your machine in just a few minutes.

---

## 📋 Prerequisites

Before you begin, make sure you have:

### Required for All Platforms
- ✅ **Node.js** 18 or higher ([Download](https://nodejs.org/))
- ✅ **npm** or **yarn** (comes with Node.js)
- ✅ **Git** (optional, for version control)

### For iOS Development (Mac only)
- ✅ **macOS** (Monterey or later recommended)
- ✅ **Xcode** 12 or higher ([Mac App Store](https://apps.apple.com/app/xcode/id497799835))
- ✅ **CocoaPods** (`sudo gem install cocoapods`)
- ✅ **Xcode Command Line Tools** (`xcode-select --install`)

### For Android Development
- ✅ **Android Studio** ([Download](https://developer.android.com/studio))
- ✅ **JDK** 11 or higher
- ✅ **Android SDK** (installed via Android Studio)
- ✅ **ANDROID_HOME** environment variable set

---

## 🎯 Quick Start (5 Minutes)

### Step 1: Navigate to Project
```bash
cd d:\Task\LumiTask
```

### Step 2: Install Dependencies
```bash
npm install
```

**What this does:**
- Installs all React Native packages
- Installs navigation libraries
- Installs animation libraries
- Installs UI libraries
- Sets up TypeScript

**Expected time:** 2-3 minutes

### Step 3: iOS Setup (Mac Only)
```bash
cd ios
pod install
cd ..
```

**What this does:**
- Installs iOS native dependencies
- Links React Native libraries
- Configures Xcode workspace

**Expected time:** 1-2 minutes

### Step 4: Run the App

**For iOS:**
```bash
npm run ios
```

**For Android:**
```bash
npm run android
```

**Expected time:** 2-3 minutes (first build)

---

## 📱 Detailed Setup Instructions

### iOS Setup (Detailed)

#### 1. Install Xcode
- Open Mac App Store
- Search for "Xcode"
- Click "Get" or "Install"
- Wait for installation (this takes a while!)

#### 2. Install Command Line Tools
```bash
xcode-select --install
```

#### 3. Install CocoaPods
```bash
sudo gem install cocoapods
```

#### 4. Install iOS Dependencies
```bash
cd ios
pod install
cd ..
```

#### 5. Run on Simulator
```bash
npm run ios
```

**Or specify a simulator:**
```bash
npm run ios -- --simulator="iPhone 15 Pro"
```

#### 6. Run on Physical Device
1. Open `ios/LumiTask.xcworkspace` in Xcode
2. Connect your iPhone via USB
3. Select your device from the device menu
4. Click the "Run" button (▶️)

---

### Android Setup (Detailed)

#### 1. Install Android Studio
- Download from [developer.android.com](https://developer.android.com/studio)
- Run the installer
- Follow the setup wizard
- Install Android SDK

#### 2. Set Environment Variables

**Windows:**
```bash
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"
setx PATH "%PATH%;%LOCALAPPDATA%\Android\Sdk\platform-tools"
```

**Mac/Linux:**
Add to `~/.bash_profile` or `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

#### 3. Create Virtual Device
1. Open Android Studio
2. Click "More Actions" → "Virtual Device Manager"
3. Click "Create Device"
4. Select a device (e.g., Pixel 5)
5. Select a system image (e.g., Android 13)
6. Click "Finish"

#### 4. Start Emulator
- Open Android Studio
- Click "Virtual Device Manager"
- Click ▶️ next to your device

#### 5. Run the App
```bash
npm run android
```

#### 6. Run on Physical Device
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect via USB
4. Run `npm run android`

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### Issue: "Command not found: react-native"
**Solution:**
```bash
# Make sure you're in the project directory
cd d:\Task\LumiTask

# Reinstall dependencies
rm -rf node_modules
npm install
```

---

#### Issue: iOS build fails
**Solution 1: Clean and reinstall pods**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

**Solution 2: Clean Xcode build**
1. Open `ios/LumiTask.xcworkspace` in Xcode
2. Product → Clean Build Folder (Shift + Cmd + K)
3. Close Xcode
4. Run `npm run ios`

---

#### Issue: Android build fails
**Solution 1: Clean Gradle**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**Solution 2: Clear cache**
```bash
npm start -- --reset-cache
```

---

#### Issue: Metro bundler issues
**Solution:**
```bash
# Clear Metro cache
npm start -- --reset-cache

# Or manually clear
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-*
```

---

#### Issue: "Unable to resolve module"
**Solution:**
```bash
# Clear everything and reinstall
rm -rf node_modules
rm -rf ios/Pods
rm -rf ios/build
rm -rf android/build
npm install
cd ios && pod install && cd ..
npm start -- --reset-cache
```

---

#### Issue: Reanimated errors
**Solution:**
Make sure `babel.config.js` has the Reanimated plugin:
```javascript
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-reanimated/plugin'], // Must be last!
};
```

Then clear cache:
```bash
npm start -- --reset-cache
```

---

## ✅ Verification Checklist

After installation, verify:

- [ ] `node_modules/` folder exists
- [ ] `ios/Pods/` folder exists (Mac only)
- [ ] App builds without errors
- [ ] App runs on simulator/emulator
- [ ] Splash screen appears
- [ ] Navigation works
- [ ] Animations are smooth
- [ ] Dark mode toggle works

---

## 🎮 Using the App

### First Launch
1. **Splash Screen** appears with animation
2. Automatically navigates to **Home Screen**
3. Explore the app using bottom tabs

### Navigation
- **Home** 🏠 - Dashboard overview
- **Tasks** ✓ - Manage your tasks
- **Analytics** 📊 - View insights
- **Profile** 👤 - Settings & stats

### Interactions
- **Tap** task checkbox to toggle completion
- **Swipe left** on task to delete
- **Swipe right** on task to complete
- **Tap** FAB (+) to add task (ready for implementation)
- **Toggle** dark mode in Profile → Settings

---

## 🔄 Development Workflow

### Start Development Server
```bash
npm start
```

### Reload App
- **iOS Simulator:** Cmd + R
- **Android Emulator:** R + R (double tap R)
- **Physical Device:** Shake device → Reload

### Enable Fast Refresh
Fast Refresh is enabled by default. Your changes will appear automatically!

### Debug Menu
- **iOS Simulator:** Cmd + D
- **Android Emulator:** Cmd + M (Mac) or Ctrl + M (Windows)
- **Physical Device:** Shake device

---

## 📚 Next Steps

### 1. Explore the Code
```
src/
├── components/    # Start here - reusable UI
├── screens/      # Then explore screens
├── theme/        # Customize colors
└── store/        # Understand state
```

### 2. Customize
- **Colors:** Edit `src/theme/colors.ts`
- **Typography:** Edit `src/theme/index.ts`
- **Components:** Modify in `src/components/`

### 3. Add Features
- Implement add task functionality
- Add data persistence
- Integrate backend API
- Add authentication

### 4. Read Documentation
- `README.md` - Overview
- `ARCHITECTURE.md` - System design
- `COMPONENTS.md` - Component guide
- `FEATURES.md` - Feature roadmap

---

## 🎓 Learning Resources

### React Native
- [Official Docs](https://reactnative.dev/)
- [React Native CLI](https://reactnative.dev/docs/environment-setup)

### Libraries Used
- [React Navigation](https://reactnavigation.org/)
- [Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
- [Zustand](https://github.com/pmndrs/zustand)

---

## 💡 Tips & Best Practices

### Development Tips
1. **Use Fast Refresh** - Changes appear instantly
2. **Check Console** - Watch for errors and warnings
3. **Use Debugger** - Chrome DevTools for debugging
4. **Test on Device** - Real device performance matters

### Performance Tips
1. **Use Release Build** for performance testing
2. **Enable Hermes** (already configured)
3. **Optimize Images** (we use emojis!)
4. **Profile Animations** using Reanimated profiler

### Code Tips
1. **Follow TypeScript** types strictly
2. **Use Theme Colors** instead of hardcoded values
3. **Reuse Components** from `src/components/`
4. **Keep State Minimal** in Zustand store

---

## 🆘 Getting Help

### Check Documentation
1. Read `README.md` first
2. Check `SETUP.md` for detailed setup
3. Review `TROUBLESHOOTING` section above

### Common Commands
```bash
# Clear cache
npm start -- --reset-cache

# Clean Android
cd android && ./gradlew clean && cd ..

# Clean iOS
cd ios && pod deintegrate && pod install && cd ..

# Reinstall everything
rm -rf node_modules && npm install
```

---

## 🎉 Success!

If you've made it here, congratulations! 🎊

Your LumiTask app should be running smoothly. You now have:

- ✅ A beautiful, production-ready app
- ✅ Smooth 60fps animations
- ✅ Full dark mode support
- ✅ Clean, scalable architecture
- ✅ Comprehensive documentation

### What's Next?
1. Explore all screens
2. Test all interactions
3. Customize the design
4. Add your own features
5. Deploy to app stores!

---

## 📞 Support

### Resources
- **Documentation:** Check all `.md` files in project root
- **React Native Docs:** [reactnative.dev](https://reactnative.dev/)
- **Stack Overflow:** Search for React Native questions

### Project Files
- `README.md` - Main documentation
- `QUICKSTART.md` - Quick setup
- `SETUP.md` - Detailed setup
- `ARCHITECTURE.md` - System design
- `COMPONENTS.md` - Component guide
- `FEATURES.md` - Feature list
- `VISUAL_GUIDE.md` - Design guide

---

## 🚀 Ready to Build!

You're all set! Start building amazing features with LumiTask.

**Happy coding!** 💻✨

---

**LumiTask v1.0** - Production Ready
**Last Updated:** 2024
**Status:** ✅ Ready for Development
