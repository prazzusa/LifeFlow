# Android Setup Guide

This guide covers everything you need to run LifeFlow on Android.

## Prerequisites

1. **Node.js** (v16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)

2. **Android Studio**
   - Download from [developer.android.com/studio](https://developer.android.com/studio)
   - Install Android SDK (API 33 or higher recommended)
   - Install Android Virtual Device (AVD)

3. **Java Development Kit (JDK)**
   - JDK 11 or higher
   - Android Studio usually includes a compatible JDK

## Environment Setup

### 1. Set Android Environment Variables

**Windows:**
```powershell
# Set ANDROID_HOME
[System.Environment]::SetEnvironmentVariable('ANDROID_HOME', 'C:\Users\<YourUsername>\AppData\Local\Android\Sdk', 'User')

# Add to PATH
$env:Path += ";$env:ANDROID_HOME\tools;$env:ANDROID_HOME\platform-tools"
```

**macOS/Linux:**
```bash
# Add to ~/.bash_profile or ~/.zshrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### 2. Verify Installation

```bash
# Check Android SDK
adb --version

# List connected devices/emulators
adb devices
```

## Running on Android

### Option 1: Android Emulator (Recommended for Development)

1. **Start Android Studio**
2. **Open AVD Manager**: Tools → Device Manager
3. **Create/Start an Emulator**:
   - Click "Create Device" if you don't have one
   - Choose a device (e.g., Pixel 5)
   - Select a system image (API 33 or higher)
   - Click "Finish" and then "Play" to start the emulator

4. **Run the app**:
   ```bash
   npm install
   npm start
   npm run android
   ```

### Option 2: Physical Android Device (Recommended for Testing)

1. **Enable Developer Options**:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Developer Options will appear in Settings

2. **Enable USB Debugging**:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"
   - Enable "Install via USB" (if available)

3. **Connect Device**:
   - Connect via USB
   - Accept "Allow USB Debugging" prompt on device
   - Verify connection: `adb devices`

4. **Run the app**:
   ```bash
   npm install
   npm start
   npm run android
   ```

### Option 3: Expo Go App (Easiest)

1. **Install Expo Go**:
   - Download from [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Start Development Server**:
   ```bash
   npm install
   npm start
   ```

3. **Connect**:
   - Scan the QR code with Expo Go app
   - Or press `a` in the terminal to open on Android device/emulator

## Android-Specific Features

The app automatically detects Android and uses appropriate services:

- **Health Tracking**: Google Fit (instead of Apple Health)
- **Screen Time**: Digital Wellbeing (instead of Screen Time)
- **Permissions**: Uses Android permission system

## Build Configuration

Android-specific settings in `app.json`:

```json
{
  "android": {
    "package": "com.lifeflow.app",
    "versionCode": 1,
    "permissions": [
      "android.permission.RECORD_AUDIO",
      "android.permission.ACTIVITY_RECOGNITION",
      "android.permission.ACCESS_FINE_LOCATION"
    ]
  }
}
```

## Troubleshooting

### Emulator Won't Start
- Ensure Android Studio is fully installed
- Check that HAXM/HAXM is installed (for Intel processors)
- Try creating a new AVD with different settings
- Increase emulator RAM allocation if needed

### "adb: command not found"
- Verify ANDROID_HOME is set correctly
- Check that platform-tools is in PATH
- Restart terminal after setting environment variables

### App Won't Install
- Check device/emulator is connected: `adb devices`
- Ensure USB debugging is enabled
- Try: `adb kill-server && adb start-server`

### Build Errors
- Clear cache: `npm start -- --clear`
- Clean Android build: Delete `android/` folder (if using bare workflow)
- Reinstall node_modules: `rm -rf node_modules && npm install`

### Google Fit Not Available
- Install Google Play Services on emulator
- Use a physical device for Google Fit testing
- Google Fit requires Google account sign-in

## Performance Tips

1. **Use Physical Device** for better performance than emulator
2. **Enable Hardware Acceleration** in emulator settings
3. **Use Release Build** for performance testing:
   ```bash
   npx expo build:android
   ```

## Next Steps

Once running on Android:
- Test all screens and navigation
- Verify platform-specific labels (Google Fit, Digital Wellbeing)
- Test permissions flow
- Check animations and interactions

For more help, see the main [SETUP.md](./SETUP.md) file.
