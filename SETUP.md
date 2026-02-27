# 📦 LumiTask Setup Instructions

## Prerequisites Check

Before starting, ensure you have:

- ✅ Node.js 18+ installed (`node --version`)
- ✅ npm or yarn installed
- ✅ React Native development environment configured

### For iOS Development:
- ✅ macOS
- ✅ Xcode 12+ installed
- ✅ CocoaPods installed (`sudo gem install cocoapods`)

### For Android Development:
- ✅ Android Studio installed
- ✅ JDK 11+ installed
- ✅ Android SDK configured
- ✅ ANDROID_HOME environment variable set

## Installation Steps

### 1️⃣ Install Node Modules

```bash
npm install
```

**Expected output:** All dependencies installed successfully

**Packages installed:**
- @react-navigation/native ^6.1.9
- @react-navigation/bottom-tabs ^6.5.11
- @react-navigation/native-stack ^6.9.17
- react-native-reanimated ^3.6.1
- react-native-gesture-handler ^2.14.1
- react-native-svg ^14.1.0
- react-native-linear-gradient ^2.8.3
- zustand ^4.4.7
- And more...

### 2️⃣ iOS Setup (Mac Only)

```bash
cd ios
pod install
cd ..
```

**Expected output:** Pod installation complete

**What this does:**
- Installs iOS native dependencies
- Links React Native libraries
- Configures Xcode workspace

### 3️⃣ Verify Installation

Check that these files exist:
- ✅ `node_modules/` folder
- ✅ `ios/Pods/` folder (iOS only)
- ✅ `android/app/build.gradle`

## Running the App

### iOS (Mac Only)

```bash
npm run ios
```

**Or specify a simulator:**
```bash
npm run ios -- --simulator="iPhone 15 Pro"
```

### Android

**Start an emulator first**, then:
```bash
npm run android
```

**Or connect a physical device** with USB debugging enabled.

## Development Workflow

### Start Metro Bundler
```bash
npm start
```

### Clear Cache (if needed)
```bash
npm start -- --reset-cache
```

### Reload App
- **iOS Simulator:** Cmd + R
- **Android Emulator:** R + R (double tap R)

## Troubleshooting

### Issue: "Command not found: react-native"
**Solution:** Make sure you're in the project directory and node_modules is installed.

### Issue: iOS build fails
**Solution:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Issue: Android build fails
**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Issue: Metro bundler issues
**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: "Unable to resolve module"
**Solution:**
```bash
rm -rf node_modules
npm install
npm start -- --reset-cache
```

## Configuration Verification

### Check New Architecture is Disabled

**Android:** Open `android/gradle.properties`
```properties
newArchEnabled=false  ✅ Should be false
```

**iOS:** No configuration needed (defaults to old architecture)

### Check Reanimated Plugin

**Babel:** Open `babel.config.js`
```javascript
plugins: ['react-native-reanimated/plugin']  ✅ Should be present
```

## App Features to Test

Once the app is running, test these features:

1. ✅ **Splash Screen** - Should show animated gradient
2. ✅ **Home Dashboard** - Should display user greeting and stats
3. ✅ **Task Management** - Swipe left/right on tasks
4. ✅ **Dark Mode** - Toggle in Profile > Settings
5. ✅ **Navigation** - Tap bottom tab icons
6. ✅ **Animations** - All interactions should be smooth (60fps)

## Performance Tips

- Use Release build for performance testing
- Enable Hermes (already configured)
- Test on physical devices for accurate performance

### Build Release APK (Android)
```bash
cd android
./gradlew assembleRelease
```

### Build Release IPA (iOS)
Use Xcode: Product > Archive

## Next Steps

1. ✅ Install dependencies
2. ✅ Run the app
3. ✅ Test all features
4. 🎨 Customize colors in `src/theme/colors.ts`
5. 📝 Add your own tasks
6. 🚀 Build and deploy

## Support

If you encounter issues:
1. Check this document first
2. Clear cache and reinstall
3. Verify React Native environment setup
4. Check React Native documentation

## Success Checklist

- [ ] Dependencies installed
- [ ] iOS pods installed (Mac only)
- [ ] App runs on iOS simulator/device
- [ ] App runs on Android emulator/device
- [ ] All screens are accessible
- [ ] Animations are smooth
- [ ] Dark mode works
- [ ] Task interactions work

## 🎉 You're All Set!

Your LumiTask app is ready for development and production use.

**Happy coding!** 🚀
