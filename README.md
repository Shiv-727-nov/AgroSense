# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# AgriSmart - Smart Agriculture Platform

This is a comprehensive frontend interface for an agricultural crop recommendation platform built with React.js and Tailwind CSS.

## Features

### Core Features
- **Crop Recommendation Engine**: AI-powered crop suggestions based on soil type, weather, location, and resources
- **Multilingual Interface**: Support for English, Hindi, and Spanish with easy language switching
- **Yield and Profit Forecasting**: Predict harvest yields, profit margins, and sustainability scores
- **Data Input and Retrieval**: Manage farm data with historical record tracking
- **Offline Accessibility**: Full offline functionality with automatic data synchronization
- **Image & Text-Based Interactions**: Upload crop images for analysis and chat support
- **Actionable Recommendations**: Clear, practical guidance based on AI analysis
- **Help & Support Section**: Tutorials, FAQs, and multiple support channels

### Technical Features
- Responsive design optimized for mobile and desktop
- TypeScript for type safety
- Context API for state management
- Local storage for offline data persistence
- PWA-ready architecture
- Accessible UI components

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navigation.tsx   # Main navigation with language switching
├── pages/              # Page components
│   ├── Home.tsx        # Landing page with feature overview
│   ├── CropRecommendation.tsx  # ML-based crop suggestions
│   ├── YieldForecast.tsx       # Profit and yield predictions
│   ├── DataManagement.tsx      # Farm data CRUD operations
│   ├── ChatSupport.tsx         # AI chat with image upload
│   └── HelpSupport.tsx         # FAQs and support resources
├── context/            # React Context for state management
│   └── AppContext.tsx  # Global app state and offline functionality
├── hooks/              # Custom React hooks
│   └── useApp.ts       # Hook for accessing app context
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared interfaces and types
└── utils/              # Utility functions
    └── i18n.ts         # Internationalization configuration
```

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`

## Key Technologies

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React i18next** for internationalization
- **Lucide React** for icons
- **Vite** for build tooling

## Features Implementation

### Crop Recommendation Engine
- Interactive form for soil type, location, season, and resource input
- Real-time recommendation generation with confidence scores
- Visual display of expected yield, profit margin, and sustainability scores

### Multilingual Support
- Complete translation system with React i18next
- Language selector in navigation
- Support for RTL languages (ready for Arabic/Hebrew)

### Offline Functionality
- Local storage persistence for all user data
- Online/offline status indicator
- Automatic data synchronization when connection restored

### Data Management
- Full CRUD operations for farm data
- Export functionality for data backup
- File upload support for data import
- Advanced filtering and search capabilities

### Chat Support
- AI-powered chat with contextual responses
- Image upload for crop analysis
- Voice recording simulation
- Quick action buttons for common questions

### Yield Forecasting
- Comprehensive profit margin calculations
- Risk factor analysis
- Market price integration
- Sustainability scoring

## Responsive Design

The platform is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones
- Progressive Web App (PWA) ready

## Customization

The platform uses Tailwind CSS with custom color schemes:
- Primary: Green tones for agricultural theme
- Secondary: Yellow/orange for accent colors
- Neutral grays for text and backgrounds

## Future Enhancements

- Integration with real ML models for crop recommendation
- Weather API integration for real-time data
- GPS integration for location-based services
- Push notifications for important updates
- Advanced analytics dashboard
- Community features for farmer networking

## Development Guidelines

- Follow TypeScript best practices
- Use semantic HTML for accessibility
- Implement proper error handling
- Maintain consistent component structure
- Write meaningful commit messages
- Test across different screen sizes

This platform serves as a comprehensive foundation for agricultural technology solutions, providing farmers with the tools they need to make informed decisions about their crops and farming practices.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
