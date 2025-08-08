# PhasePals - Women's Cycle-Aware Friendship App

## Project Overview

PhasePals is a privacy-first, women-only friend-finding application that matches users based on similar menstrual cycle patterns, symptoms, and life goals. Built with modern web technologies, it provides a safe space for women to connect with others who understand their cyclical experiences.

## Technology Stack

- **Framework**: Nuxt 4 with Vue 3
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/Nuxt with Reka UI
- **Authentication**: Supabase
- **Database**: Supabase PostgreSQL
- **Payments**: Stripe integration
- **Analytics**: Vercel Analytics
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **AI**: OpenAI API integration
- **MCP**: Model Context Protocol support

## Key Features

### Core Functionality
- **Cycle-Aware Matching**: Algorithm that matches users based on menstrual cycle phases, symptoms, and energy patterns
- **Privacy-First Design**: Pseudonymous profiles with optional anonymous signup
- **Micro-Communities**: "Circles" for specific topics like "Severe cramps crew" or "Postpartum night-owls"
- **Phase-Based Event Planning**: Suggests activities aligned with current cycle energy levels
- **Secure Messaging**: 1:1 chat with safety features like photo-blur and reporting

### Technical Implementation
- **HealthKit Integration**: Optional import from Apple Health Cycle Tracking
- **Location Services**: Proximity-based matching with ephemeral location sharing
- **Data Privacy**: On-device cycle storage with encrypted transmission
- **Safety Features**: Rate limiting, moderation tools, and privacy controls

## Project Structure

```
phase-pals-app/
├── components/           # Vue components (UI and custom)
├── composables/         # Vue composables for state management
├── layouts/            # Nuxt layouts
├── middleware/         # Route middleware (auth)
├── pages/              # Application pages
├── server/             # Server-side API routes
├── assets/             # Static assets and CSS
├── lib/                # Utility functions
└── public/             # Public static files
```

## Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account
- OpenAI API key

### Installation
```bash
# Install dependencies
npm install

# Copy environment file
cp ./.env.example ./.env

# Start development server
npm run dev
```

### Environment Variables
Required environment variables:
- `OPENAI_API_KEY`: OpenAI API key for AI features
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `STRIPE_PRICE_ID`: Stripe price ID for subscriptions
- `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- Supabase credentials (URL and anon key)

## Architecture

### Frontend
- **Nuxt 4**: Full-stack Vue framework with SSR
- **Vue 3**: Composition API with TypeScript
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/Nuxt**: Accessible UI components
- **VueUse**: Composition utilities for Vue

### Backend
- **Supabase**: Authentication, database, and real-time features
- **Server Routes**: Nuxt server API endpoints
- **Stripe**: Payment processing and webhooks
- **MCP**: Model Context Protocol for AI integration

### Data Flow
1. User authentication via Supabase
2. Cycle data stored in Supabase (with privacy controls)
3. Matching algorithm processes compatibility scores
4. Real-time updates for messages and circle activities
5. Analytics tracking for user engagement

## Security & Privacy

- **End-to-End Encryption**: Sensitive data encrypted at rest and in transit
- **Anonymous Options**: Device-bound accounts without personal information
- **Data Minimization**: Only essential data collected and stored
- **GDPR Compliance**: Full data export and deletion capabilities
- **Regular Security Audits**: Automated security scanning and monitoring

## Deployment

### Development
```bash
npm run dev          # Development server with hot reload
```

### Production
```bash
npm run build        # Production build
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # ESLint with auto-fix
```

## Target Audience

**Primary**: Anna, 27 - Urban professional with irregular cycles seeking friends who understand her experience
**Secondary**: Maya, 34 - TTC (trying to conceive) looking for a supportive community in the same life stage

## Business Model

- Freemium model with basic matching features free
- Premium subscription for advanced matching algorithms and circle creation
- Partner integrations with health and wellness services
- B2B partnerships with healthcare providers

## Future Roadmap

- Android app with Google Fit integration
- Advanced symptom management features
- Verified venue partnerships
- Partner/supporter view (similar to Clue Connect)
- AI-powered cycle predictions and insights

## Contributing

This project follows standard git workflow with:
- Feature branches for development
- Pull requests for code review
- Automated testing and deployment
- Code style enforcement via ESLint

## License

Apache License 2.0 - see LICENSE file for details