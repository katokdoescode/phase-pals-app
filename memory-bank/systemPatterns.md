# System Patterns: PhasePals

## System Architecture
**Full-Stack Web Application**: Nuxt 4 provides both frontend and server-side capabilities in a unified framework
**Client-Side Vue**: Frontend built with Vue 3 Composition API and TypeScript for type safety
**Serverless API**: Nuxt server routes handle API endpoints and business logic
**Real-Time Features**: Supabase Realtime enables live messaging and circle updates
**Database-First**: Supabase PostgreSQL with clear schema design for user data and relationships

## Key Technical Decisions
- **Nuxt 4 over React**: Chosen for Vue ecosystem, better TypeScript integration, and unified full-stack approach
- **Supabase over Firebase**: More mature PostgreSQL database, better real-time features, and open-source nature
- **Tailwind CSS v4**: Latest version with improved performance and CSS-first approach
- **Shadcn/Nuxt**: Accessible UI components that can be customized with PhasePals branding
- **TypeScript Strict Mode**: Full type safety to catch errors early and improve developer experience
- **Privacy-First Data Storage**: Minimize data collection, encrypt sensitive information, user-controlled sharing

## Design Patterns in Use
- **Composition API Pattern**: Vue 3 Composition API for reusable logic and state management
- **Composable Pattern**: Custom composables for business logic (matching, cycle tracking, etc.)
- **Repository Pattern**: Data access layer for Supabase operations
- **Service Pattern**: External API integrations (Stripe, OpenAI, HealthKit)
- **Component-First Architecture**: Build reusable UI components following Shadcn patterns
- **Middleware Pattern**: Route protection and authentication in Nuxt middleware
- **Privacy by Design**: Privacy considerations embedded in every architectural decision

## Component Relationships
- **Authentication Flow**: Supabase Auth → Nuxt Middleware → Protected Routes
- **Data Flow**: Vue Components → Composables → Supabase Services → Database
- **Real-Time Updates**: Supabase Realtime → Vue Composables → Component Reactivity
- **UI System**: Shadcn Base Components → PhasePals Customization → Application Pages
- **State Management**: Pinia for global state, composables for local state, Supabase for persistent data

## Critical Implementation Paths
- **User Onboarding**: Anonymous/Email Signup → Profile Creation → Cycle Data Entry → Privacy Settings
- **Matching Algorithm**: User Data → Compatibility Scoring → Match Suggestions → User Feedback
- **Circle Creation**: Circle Setup → Member Invitation → Real-time Communication → Moderation
- **Messaging System**: User Discovery → Chat Initiation → Message Exchange → Safety Features
- **Payment Processing**: Subscription Selection → Stripe Payment → Access Grant → Billing Management
- **Privacy Controls**: Data Collection → User Consent → Storage → Sharing Preferences → Deletion