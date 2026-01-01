# LifeFlow

A calm, minimalist lifestyle app built with React Native and Expo. Available for both iOS and Android.

## Features

- 🎯 Habit tracking with beautiful Life Ring visualization
- 🏃 Fitness integration (Apple Health on iOS, Google Fit on Android)
- 💰 Financial insights and spending tracking
- 📱 Screen time awareness (Screen Time on iOS, Digital Wellbeing on Android)
- 🎤 Voice reflections
- 📊 Weekly reviews and insights
- ⚙️ Comprehensive settings

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- **For iOS**: Xcode (Mac only) or Expo Go app on iOS device
- **For Android**: Android Studio with emulator or Expo Go app on Android device

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
# iOS (Mac only)
npm run ios

# Android
npm run android

# Or scan the QR code with Expo Go app on your device
```

## Platform Compatibility

The app is fully compatible with both iOS and Android:

- **iOS**: Uses Apple Health and Screen Time
- **Android**: Uses Google Fit and Digital Wellbeing
- **Cross-platform**: All UI components and navigation work seamlessly on both platforms

## Project Structure

```
LifeFlow/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── LifeRing.tsx
│   │   └── PrimaryButton.tsx
│   ├── constants/           # Design tokens and constants
│   │   └── DesignTokens.ts
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/             # All screen components
│   │   ├── LaunchScreen.tsx
│   │   ├── WelcomeScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── ...
│   └── utils/               # Utility functions
│       └── platform.ts      # Platform-specific helpers
├── App.tsx                  # Main app entry point
├── app.json                 # Expo configuration (iOS & Android)
├── package.json
└── tsconfig.json
```

## Design System

The app follows a calm, minimal design philosophy with:
- Soft gradient backgrounds
- Generous spacing and padding
- Apple-quality animations
- Accessible touch targets
- No visual clutter

See `src/constants/DesignTokens.ts` for color palette, typography, and spacing values.

## Screens

1. **Launch Screen** - Initial app loading
2. **Welcome Screen** - App introduction
3. **Onboarding** - Life areas and support style selection
4. **Permissions** - Request access to health, screen time, etc.
5. **Home Screen** - Daily habits and Life Ring progress
6. **Add Habit** - Create new habits
7. **Habit Success** - Completion feedback
8. **Fitness** - Steps and active minutes
9. **Finance** - Spending and savings tracking
10. **Screen Time** - Daily usage awareness
11. **Voice Reflection** - Record voice notes
12. **Reflection Review** - Edit and tag reflections
13. **Weekly Review** - Weekly summary and insights
14. **Insights** - Pattern discoveries
15. **Settings** - App configuration

## Development

The app uses:
- React Native with Expo
- TypeScript
- React Navigation for routing
- React Native Reanimated for animations
- Expo Linear Gradient for gradients
- React Native SVG for custom graphics

## License

MIT
