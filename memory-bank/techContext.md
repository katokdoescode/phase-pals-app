# Tech Context: PhasePals

## Technologies Used
- **Frontend Framework**: Nuxt 4 with Vue 3 Composition API
- **Programming Language**: TypeScript with strict type checking
- **Styling**: Tailwind CSS v4 with custom design system
- **UI Components**: Shadcn/Nuxt with Reka UI customization
- **Authentication**: Supabase Auth with email and anonymous options
- **Database**: Supabase PostgreSQL with real-time capabilities
- **Payments**: Stripe API for subscription management
- **AI Integration**: OpenAI API for smart matching and content generation
- **Analytics**: Vercel Analytics for user behavior tracking
- **Icons**: Lucide React for consistent iconography
- **Health Integration**: HealthKit (Apple) for optional cycle data import
- **Real-time**: Supabase Realtime for live messaging and updates
- **MCP**: Model Context Protocol for advanced AI features

## Development Setup
- **Node.js**: Version 18+ required
- **Package Manager**: npm (yarn optional but not preferred)
- **IDE**: VS Code with Vue, TypeScript, and Tailwind extensions
- **Version Control**: Git with feature branch workflow
- **Environment Variables**: .env file for API keys and configuration
- **Development Server**: `npm run dev` with hot reload
- **Build Process**: `npm run build` for production deployment
- **Code Quality**: ESLint with auto-fix functionality
- **Testing**: Unit tests with Vitest, E2E tests with Playwright

## Technical Constraints
- **Privacy Regulations**: GDPR compliance required for all data handling
- **Women-Only**: Technical verification system needed for user gender validation
- **Data Minimization**: Only collect essential cycle data with explicit consent
- **Security**: End-to-end encryption for sensitive data, HTTPS for all API calls
- **Performance**: Must handle real-time messaging and matching algorithms efficiently
- **Accessibility**: WCAG compliance for all UI components
- **Mobile-First**: Responsive design required for all screen sizes
- **Offline Support**: Service workers for limited offline functionality

## Dependencies
- **Core Dependencies**: Nuxt, Vue 3, TypeScript, Tailwind CSS
- **UI Framework**: Shadcn/Nuxt, Reka UI, Lucide React
- **State Management**: Pinia for global state management
- **Data Fetching**: Nuxt useFetch, useAsyncData for server-side data
- **Form Handling**: VueUse for form validation and utilities
- **Date Handling**: date-fns for cycle calculations and date formatting
- **Charts**: Chart.js or similar for cycle visualization
- **Maps**: Leaflet or Mapbox for location-based features
- **Testing**: Vitest for unit tests, Playwright for E2E tests
- **Build Tools**: Vite for fast development and building

## Tool Usage Patterns
- **Code Organization**: Follow Nuxt conventions with clear file structure
- **Component Development**: Build reusable components with TypeScript props
- **Composable Pattern**: Extract reusable logic into composables
- **API Integration**: Use Nuxt server routes for external API calls
- **Database Operations**: Repository pattern for Supabase interactions
- **Error Handling**: Global error handling with user-friendly messages
- **Logging**: Structured logging for debugging and monitoring
- **Environment Management**: Different configs for development, staging, production
- **Deployment**: Vercel for frontend deployment, Supabase for backend
- **Monitoring**: Application performance monitoring and error tracking
- **Security**: Regular security audits and dependency updates