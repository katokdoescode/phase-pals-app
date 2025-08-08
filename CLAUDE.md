# PhasePals Development Guidelines

## Project Identity

**App**: PhasePals - A privacy-first, women-only friend-finding app that matches users based on menstrual cycle patterns, symptoms, and life goals.

**Core Mission**: Create a safe, stigma-free space where women can connect with others who understand their cyclical experiences.

**Target Audience**: 
- Primary: Anna, 27 - Urban professional with irregular cycles seeking understanding friends
- Secondary: Maya, 34 - TTC (trying to conceive) looking for supportive community

## Technology Stack

**Frontend**: Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4
**UI Components**: Shadcn/Nuxt with Reka UI
**Backend**: Supabase (auth, database, real-time)
**Payments**: Stripe integration
**AI**: OpenAI API integration
**Analytics**: Vercel Analytics
**Icons**: Lucide React
**MCP**: Model Context Protocol support

## Development Principles

### 1. Privacy-First Design
- **Default to pseudonymous**: Use first names or aliases, never require real names
- **Anonymous signup option**: Support device-bound accounts without email
- **Data minimization**: Only collect essential cycle data with explicit user consent
- **On-device storage**: Keep cycle metrics on device when possible, encrypt when transmitted
- **Granular controls**: Let users precisely control what data is shared

### 2. Safety & Security
- **Women-only space**: Implement verification system (ID or network-based)
- **Photo-blur by default**: Protect user privacy in shared images
- **Ephemeral location**: Location sharing only per event, not persistent
- **Rate limiting**: Prevent spam and abuse
- **Moderation tools**: Built-in reporting and blocking features

### 3. Science-Based Approach
- **Evidence-based matching**: Match on similarity and needs, not menstrual "syncing" myths
- **Educational content**: Debunk period-sync myths with friendly, science-backed explanations
- **HealthKit integration**: Optional import from Apple Health with user permission
- **No medical advice**: Focus on peer support, not medical guidance

### 4. User Experience
- **Warm, modern design**: Use the defined palette (aubergine #5B2E5E, sea-teal #2DA5A0, sand #F4E9DA, ink #0E0E10)
- **Avoid stereotypes**: No pink clichés, use sophisticated typography (Inter for UI, Fraunces for headers)
- **Phase-aware UI**: Adapt interface energy levels based on user's current cycle phase
- **Explainable matching**: Show users why they matched with others

## Core Features to Implement

### MVP Features
1. **Onboarding Flow**
   - Ultra-short questionnaire about cycle patterns
   - Current phase and symptom tracking
   - Life stage and goals selection
   - Optional HealthKit import

2. **Matching Algorithm**
   - Phase-aware compatibility scoring
   - Proximity-based matching
   - Goals and life stage weighting
   - Explainable match results

3. **Circles (Micro-communities)**
   - Topic-based discussion groups
   - Phase-specific circle suggestions
   - Real-time messaging
   - Moderation tools

4. **Event Planning**
   - Phase-aligned activity suggestions
   - Low-effort meetup options
   - Energy-level appropriate planning
   - Location-based discovery

### Technical Implementation
- Use Supabase for user authentication and data storage
- Implement real-time features with Supabase Realtime
- Use Stripe for subscription management
- Integrate OpenAI API for smart matching and content generation
- Implement MCP for advanced AI features

## Code Style & Architecture

### File Structure
```
components/     # Vue components (UI + custom)
composables/    # Vue composition functions
layouts/        # Nuxt layouts
middleware/     # Route middleware (auth)
pages/          # Application pages
server/         # Server-side API routes
assets/         # Static assets and CSS
lib/           # Utility functions
public/        # Public static files
```

### Coding Standards
- **TypeScript**: Use full type safety throughout
- **Composition API**: Prefer Vue 3 Composition API
- **Tailwind CSS**: Use utility classes for styling
- **ESLint**: Follow configured linting rules
- **Component structure**: Use SFC (Single File Components)

### Naming Conventions
- **Components**: PascalCase (e.g., `UserProfile.vue`)
- **Files**: kebab-case (e.g., `user-profile.vue`)
- **Functions**: camelCase (e.g., `calculateMatchScore`)
- **Variables**: camelCase (e.g., `currentPhase`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `MAX_MATCH_DISTANCE`)

## Security Considerations

### Data Protection
- Encrypt sensitive data at rest and in transit
- Implement proper authentication and authorization
- Use HTTPS for all API calls
- Validate all user inputs
- Implement proper session management

### Privacy Compliance
- GDPR compliant data handling
- Clear data export and deletion options
- Transparent privacy policy
- User-controlled data sharing preferences
- Regular security audits

## Development Workflow

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: Feature branches
- `hotfix/*`: Emergency fixes

### Testing
- Implement unit tests for core functions
- Add integration tests for API endpoints
- Include E2E tests for user flows
- Test accessibility compliance

### Deployment
- Use automated CI/CD pipeline
- Implement proper environment separation
- Monitor application performance and errors
- Regular security scanning

## Design System

### Color Palette
- **Primary**: Deep Aubergine (#5B2E5E)
- **Secondary**: Sea Teal (#2DA5A0) 
- **Background**: Sand (#F4E9DA)
- **Text**: Ink (#0E0E10)

### Typography
- **UI**: Inter (humanist sans)
- **Headers**: Fraunces (friendly serif)
- **Scale**: Responsive typography based on viewport

### Components
- Use Shadcn/Nuxt components as base
- Customize with PhasePals branding
- Ensure accessibility compliance
- Test across different screen sizes

## Performance Optimization

### Frontend
- Implement code splitting
- Use lazy loading for images
- Optimize bundle size
- Cache static assets
- Use service workers for offline functionality

### Backend
- Implement database indexing
- Use CDN for static assets
- Optimize API response times
- Implement proper caching strategies
- Monitor database performance

## Analytics & Monitoring

### User Analytics
- Track key metrics (D7 retention, match rates, circle participation)
- Monitor user engagement patterns
- Track conversion funnel
- Implement event tracking

### Technical Monitoring
- Monitor application performance
- Track error rates
- Set up alerting for critical issues
- Monitor API response times
- Track database performance

## Legal & Compliance

### Privacy Policy
- Clear data usage policies
- User rights explanation
- Data retention policies
- Third-party service disclosures

### Terms of Service
- Community guidelines
- Prohibited activities
- Content moderation policies
- User responsibilities

## Future Considerations

### Scaling
- Prepare for user growth
- Implement horizontal scaling
- Optimize database queries
- Consider microservices architecture

### Internationalization
- Prepare for multiple languages
- Consider cultural differences
- Adapt to regional regulations
- Localize content appropriately

### Platform Expansion
- Android app development
- Google Fit integration
- Web app improvements
- API for third-party integrations