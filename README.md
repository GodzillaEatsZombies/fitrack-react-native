# 🏋️ FitTrack - React Native Fitness Tracker

A modern, fully-functional fitness tracking mobile application built with React Native and Expo. This project demonstrates clean code architecture, nested navigation (bottom tabs + stack), data persistence, and a polished UI using NativeWind (Tailwind CSS for React Native).

## 📱 Screenshots

<table>
  <tr>
    <td><img src="./screenshots/FitTrack-HomeScreen.png" alt="Home Screen" width="200"/></td>
    <td><img src="./screenshots/FitTrack-LogWorkoutScreen.png" alt="Log Workout" width="200"/></td>
    <td><img src="./screenshots/FitTrack-RoutinesScreen.png" alt="Workout Routines" width="200"/></td>
  </tr>
  <tr>
    <td align="center"><b>Home Dashboard</b></td>
    <td align="center"><b>Log Workout</b></td>
    <td align="center"><b>Workout Routines</b></td>
  </tr>
  <tr>
    <td><img src="./screenshots/FitTrack-StatisticsScreen.png" alt="Statistics" width="200"/></td>
    <td><img src="./screenshots/FitTrack-ProfileScreen.png" alt="Profile" width="200"/></td>
    <td></td>
  </tr>
  <tr>
    <td align="center"><b>Statistics & Progress</b></td>
    <td align="center"><b>Profile & Settings</b></td>
    <td></td>
  </tr>
</table>

## ✨ Features

### Core Functionality
- **📊 Dashboard** - View weekly stats, total calories burned, and current streak
- **➕ Log Workouts** - Track 6 different workout types with duration, calories, and notes
- **🏃 Workout Routines** - Browse 6 pre-built workout routines with difficulty levels
- **📈 Statistics & Progress** - Track your fitness journey with weekly charts and achievements
- **🎯 Weekly Goals** - Set and track weekly workout targets (3-7 workouts)
- **🏆 Achievements** - Unlock badges for workout milestones
- **💾 Data Persistence** - All data saved locally using AsyncStorage
- **🔄 Pull to Refresh** - Refresh workout data on the home screen

### Screens Overview

| Screen | Description |
|--------|-------------|
| **Home** | Dashboard with stats cards, recent workouts, and quick actions |
| **Log Workout** | Form to log workouts with type, duration, calories, and notes |
| **Workouts** | 6 expandable workout routines (Beginner to Advanced) |
| **Statistics** | Progress tracking with weekly chart and 6 achievements |
| **Profile** | Settings, weekly goal selector, and workout history |

### UI/UX Highlights
- Clean, modern interface with gradient headers
- Bottom tab navigation with nested stack navigators
- Expandable workout routine cards
- Color-coded difficulty badges (Beginner/Intermediate/Advanced)
- Empty states with helpful prompts
- Form validation with user-friendly alerts
- Responsive design with NativeWind (Tailwind CSS)
- Professional color scheme (Indigo/Purple theme)

## 🛠️ Tech Stack

### Core Technologies
- **React Native 0.79.6** - Mobile app framework
- **Expo SDK 53** - Development platform
- **React 19.0.0** - UI library
- **React Navigation 7.x** - Navigation (Bottom Tabs + Stack)

### Key Libraries
- **@react-navigation/bottom-tabs** - Bottom tab navigation
- **@react-navigation/stack** - Stack navigation
- **NativeWind 4.2.1** - Tailwind CSS for React Native styling
- **AsyncStorage 2.1.2** - Local data persistence
- **React Native Gesture Handler** - Touch gesture support
- **React Native Reanimated 3.17.5** - Smooth animations
- **React Native Safe Area Context** - Safe area management

### Development Tools
- **Tailwind CSS 3.4.18** - Utility-first CSS framework
- **Babel Preset Expo** - Expo-specific Babel configuration

## 📂 Project Structure

```
FitTrack/
├── App.js                      # Navigation setup (Bottom Tabs + Stacks)
├── package.json                # Dependencies and scripts
├── babel.config.js             # Babel configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── metro.config.js             # Metro bundler config
├── global.css                  # Global Tailwind styles
├── screens/
│   ├── HomeScreen.js           # Dashboard with stats & quick actions
│   ├── LogWorkoutScreen.js     # Workout logging form
│   ├── WorkoutsScreen.js       # 6 workout routines (expandable)
│   ├── StatsScreen.js          # Progress tracking & achievements
│   └── ProfileScreen.js        # Settings and workout history
├── screenshots/                # App screenshots for portfolio
└── components/                 # Reusable components
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FitTrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start -c
   ```

4. **Run on your device**
   - **iOS:** Press `i` or run `npm run ios`
   - **Android:** Press `a` or run `npm run android`
   - **Physical Device:** Scan QR code with Expo Go app

### Troubleshooting

If you encounter issues with NativeWind or Reanimated:

```bash
# Clear all caches
npx expo start -c

# Reinstall node modules
rm -rf node_modules
npm install
```

## 💡 Key Implementation Details

### Navigation Architecture
Nested navigation with Bottom Tabs containing Stack Navigators:

```javascript
// Bottom Tabs (2 tabs)
<Tab.Navigator>
  <Tab.Screen name="Home" component={HomeStack} />
  <Tab.Screen name="Profile" component={ProfileStack} />
</Tab.Navigator>

// Home Stack contains:
// HomeMain → LogWorkout, Workouts, Stats

// Profile Stack contains:
// ProfileMain
```

### Data Persistence
All workout data is stored locally using AsyncStorage:
```javascript
// Save workout
await AsyncStorage.setItem('workouts', JSON.stringify(workouts));

// Load workouts
const stored = await AsyncStorage.getItem('workouts');
const workouts = stored ? JSON.parse(stored) : [];
```

### Expandable Workout Cards
Interactive cards that expand to show exercise details:
```javascript
const [expanded, setExpanded] = useState(null);

const toggleExpand = (id) => {
  setExpanded(expanded === id ? null : id);
};
```

### NativeWind Styling
Tailwind utility classes for React Native:
```javascript
<View className="bg-indigo-600 px-6 pt-8 pb-12">
  <Text className="text-white text-3xl font-bold">FitTrack</Text>
</View>
```

## 🎯 What This Project Demonstrates

### Technical Skills
- ✅ React Native mobile app development
- ✅ Expo SDK integration and configuration
- ✅ Nested navigation (Bottom Tabs + Stack Navigator)
- ✅ State management with React Hooks (useState, useEffect, useCallback)
- ✅ Async data persistence with AsyncStorage
- ✅ Form handling and validation
- ✅ Expandable/collapsible UI components
- ✅ Modern styling with NativeWind/Tailwind
- ✅ Component architecture and code organization

### Professional Practices
- ✅ Clean, readable code structure
- ✅ User-friendly error handling
- ✅ Proper state management
- ✅ Responsive UI design
- ✅ Empty state handling
- ✅ Pull-to-refresh functionality
- ✅ Professional git workflow
- ✅ Comprehensive documentation

## 📦 Available Scripts

- `npm start` or `npx expo start` - Start Expo development server
- `npx expo start -c` - Start with cache cleared
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator

## 🔧 Configuration Files

### babel.config.js
```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

### tailwind.config.js
```javascript
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 🎨 Design System

### Color Scheme
| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#6366f1` | Headers, buttons, active states |
| **Orange** | `#f97316` | Calories, intermediate badges |
| **Pink** | `#ec4899` | Streak counter |
| **Emerald** | `#10b981` | Beginner badges |
| **Red** | `#ef4444` | Advanced badges |

### Workout Routines
| Routine | Difficulty | Duration | Calories |
|---------|------------|----------|----------|
| Beginner Full Body | 🟢 Beginner | 25 min | 150-200 |
| HIIT Cardio Blast | 🟠 Intermediate | 20 min | 250-350 |
| Upper Body Strength | 🟠 Intermediate | 35 min | 200-280 |
| Core Crusher | 🟠 Intermediate | 15 min | 100-150 |
| Leg Day Destroyer | 🔴 Advanced | 40 min | 300-400 |
| Yoga Flow | 🟢 Beginner | 30 min | 100-150 |

## 🌟 Features Roadmap (Future Enhancements)

- [ ] Dark mode support
- [ ] Push notifications for workout reminders
- [ ] Charts and data visualization library
- [ ] Workout templates customization
- [ ] Social sharing features
- [ ] Cloud sync with backend API
- [ ] User authentication
- [ ] Exercise library with instructions

## 👨‍💻 Developer Notes

This app was built using **modern React Native best practices** and demonstrates proficiency with:

- **Mobile-First Development** - Built specifically for iOS/Android
- **Component-Based Architecture** - Modular, reusable code
- **Nested Navigation** - Bottom tabs with stack navigators
- **State Management** - Proper use of React Hooks
- **Data Persistence** - Client-side storage with AsyncStorage
- **Navigation Patterns** - Tab + stack navigation with smooth transitions
- **Styling Systems** - Modern utility-first CSS with NativeWind
- **Error Handling** - User-friendly alerts and validation

### Why Expo SDK 53?
This project uses Expo SDK 53 (instead of SDK 54) for maximum stability with NativeWind v4. SDK 53 uses React 18.2.0, which is fully compatible with all dependencies, ensuring zero compatibility issues.

## 📄 License

This is a portfolio/demonstration project. Feel free to use it as inspiration for your own projects!

## 🤝 Contact

Built by **Raymond** as part of a freelance portfolio.

**Skills Demonstrated:**
- React Native Development
- Expo Framework
- Mobile UI/UX Design
- Navigation Architecture
- State Management
- Data Persistence
- Modern JavaScript/ES6+
- Git Version Control

---

**Note:** This is a demonstration project showcasing mobile development skills for potential clients and employers. The app is fully functional and demonstrates production-ready code quality.