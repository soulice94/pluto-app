
# Pluto

Pluto is a proof of concept for and application for analyze your account statements for having a quick insights about yours monthly cards spendings, this app is powered by React Native. This project is the front end for the Pluto backend and it's part for PyTalavera September's 2025 meet up.

## Features
- **React Native** for building cross-platform mobile apps
- **Expo** for fast development and deployment
- **NativeWind v4** for utility-first styling
- **Dark and light mode** UI adapts to theme
- **Navigation** powered by React Navigation and Expo Router
- **File Upload & Document Picker**
- **React Reducer** for state management
- **TypeScript** for type safety

## Tech Stack

- React Native 0.79
- Expo 53
- NativeWind 4
- React Navigation
- TypeScript
- Tailwind CSS

## Getting Started

1. **Install dependencies:**
  ```sh
  yarn install
  ```
2. **Start the development server:**
  ```sh
  yarn dev
  ```
3. **Run on Android/iOS/Web:**
  ```sh
  yarn android
  yarn ios
  yarn web
  ```

## Project Structure

- `app/` - Main app screens and layout
- `components/` - Reusable UI components
- `lib/` - Utilities, context, icons, and actions
- `assets/` - Images and static assets
- `action/` - File upload and filter actions

## Customization

- Easily extend UI components in `components/ui/`
- Update theme and navigation in `lib/`
- Configure Tailwind in `tailwind.config.js`

## Analyze Strategies
For make the analysis correctly I need to customize the document upload and processing flow, so the current two strategies are:

* **Strategy 1**: Using a [Stori Card](https://www.storicard.com/) account statement.

* **Strategy 2**: Using a [Plata Card](https://platacard.mx/es) account statement.

*Note*: For using another banks or cards statements you need to update the pluto backend for achieve this since the document structure may vary and the LLM prompt also.

## Testing the app
1. Run the app on your device or emulator.
2. Select first your strategy for analyzing account statements, you need to do this again if you want to use different strategies, once selected you cannot change it.
3. Press the Select your documents button to upload and analyze your account statements.
4. Press the Analyze button to start the analysis.
5. You will see a table with your resumed analysis results.

## About First time booting
I test this project using a Mac Silicon, so probably you need to do some adjustments if you're using a different architecture.

