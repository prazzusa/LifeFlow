# LifeFlow - Local Setup Guide

## Prerequisites

Before running the project, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js) or **yarn**
   - Verify installation: `npm --version` or `yarn --version`

3. **Expo CLI** (optional, but recommended globally)
   ```bash
   npm install -g expo-cli
   ```

4. **For iOS development (Mac only)**:
   - Xcode (from Mac App Store)
   - iOS Simulator (comes with Xcode)
   - CocoaPods: `sudo gem install cocoapods`

5. **For Android development**:
   - Android Studio
   - Android SDK and emulator setup

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd LifeFlow
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages listed in `package.json`.

### 3. Start the Development Server
```bash
npm start
```

This will start the Expo development server and open a terminal interface with options.

## Running the App

### Option 1: iOS Simulator (Mac only)
```bash
npm run ios
```

This will:
- Start the Expo dev server
- Open iOS Simulator automatically
- Install and launch the app

### Option 2: Android Emulator
```bash
npm run android
```

**Prerequisites**: Make sure you have:
- Android Studio installed
- An Android Virtual Device (AVD) created
- Android emulator running before executing this command

### Option 3: Physical Device (Recommended for testing)

1. **Install Expo Go app**:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Start the dev server**:
   ```bash
   npm start
   ```

3. **Connect your device**:
   - **Same WiFi**: Scan the QR code displayed in terminal with:
     - iOS: Use Camera app to scan QR code
     - Android: Use Expo Go app to scan QR code
   - **Tunnel mode** (if on different networks):
     ```bash
     npm start -- --tunnel
     ```

4. The app will load on your device automatically.

### Option 4: Web Browser
```bash
npm run web
```

Note: Some native features may not work in web mode.

## Development Workflow

### Making Changes
- The app uses **Fast Refresh** - changes to code will automatically reload
- Save any file to see changes instantly
- If changes don't appear, press `r` in the terminal to reload

### Debugging
- Press `j` to open debugger
- Press `m` to toggle menu
- Press `r` to reload app
- Press `i` to open iOS simulator
- Press `a` to open Android emulator

### Stopping the Server
- Press `Ctrl+C` in the terminal

## Troubleshooting

### Common Issues

1. **"expo: command not found"**
   ```bash
   npm install -g expo-cli
   # or use npx
   npx expo start
   ```

2. **Metro bundler cache issues**
   ```bash
   npm start -- --clear
   ```

3. **Node modules issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

4. **iOS Simulator won't open**
   - Make sure Xcode is installed
   - Open Xcode at least once to accept licenses
   - Try: `open -a Simulator`

5. **Android emulator issues**
   - Ensure Android Studio and emulator are running
   - Check `ANDROID_HOME` environment variable is set
   - Verify emulator is visible: `adb devices`

6. **Port already in use**
   - Change port: `npm start -- --port 8082`
   - Or kill the process using port 8081

7. **TypeScript errors**
   ```bash
   # Make sure types are installed
   npm install --save-dev @types/react @types/react-native
   ```

### Windows-Specific Notes
- Use PowerShell or Command Prompt (not Git Bash for npm commands)
- For Android: Ensure Android Studio SDK is properly configured
- iOS development is not available on Windows (use Expo Go on physical device)

## Project Structure Quick Reference

```
LifeFlow/
├── App.tsx                 # Main entry point
├── src/
│   ├── components/        # Reusable components
│   ├── constants/         # Design tokens
│   ├── navigation/        # Navigation setup
│   └── screens/           # All screen components
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Next Steps

Once the app is running:
- Navigate through the onboarding flow
- Explore all 16 screens
- Test habit creation and tracking
- Check out the Life Ring visualization

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
