# Supabase Setup Guide for PhasePals

## Prerequisites
- Node.js 18+ installed
- Supabase account (https://supabase.com)
- PhasePals project repository

## Step 1: Create Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in project details:
   - **Organization**: Your organization name
   - **Name**: `phase-pals` or your preferred name
   - **Database Password**: Generate a strong password
   - **Region**: Choose closest to your users
4. Click "Create new project"

## Step 2: Configure Environment Variables

Once your project is created, get the credentials from Project Settings → API:

```bash
# Copy these to your .env file
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 3: Run Database Migration

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Link your project:
```bash
supabase link --project-ref your-project-id
```

3. Run the migration:
```bash
supabase db push
```

## Step 4: Configure Authentication

Go to Authentication → Settings in your Supabase dashboard:

### Site URL
- **Site URL**: `http://localhost:3001` (development)
- **Redirect URLs**: Add your production URL

### OAuth Providers
Enable the following providers:
- **Google**: Enable for Google sign-in
- **Email**: Enable for email/password authentication

### Email Templates
Customize email templates with PhasePals branding:
- Confirmation email
- Password reset email
- Magic link email

## Step 5: Set Up Storage

Create storage buckets for user uploads:

1. Go to Storage → New bucket
2. Create buckets:
   - `avatars`: User profile pictures
   - `circle-images`: Circle cover images
   - `event-images`: Event images
   - `message-attachments`: Message attachments

3. Set up security policies:
   - Users can only upload to their own folders
   - Public read access for avatars
   - Private access for sensitive content

## Step 6: Configure Row Level Security (RLS)

The migration includes comprehensive RLS policies. Verify they're applied:

1. Go to Authentication → Policies
2. Check that all tables have policies enabled
3. Test with different user roles

## Step 7: Set Up Webhooks

For Stripe integration:

1. Go to Database → Webhooks
2. Create webhook for Stripe events
3. Configure endpoint: `/api/stripe/webhook`

## Step 8: Enable Extensions

The migration enables necessary extensions. Verify:

1. Go to Database → Extensions
2. Ensure these are enabled:
   - `uuid-ossp`
   - `pgcrypto`
   - `pg_stat_statements`
   - `pg_cron` (for cleanup jobs)

## Step 9: Test the Setup

1. Run the development server:
```bash
npm run dev
```

2. Test authentication:
   - Sign up with email
   - Sign in with Google
   - Test anonymous access

3. Verify database connection:
   - Check if users table is accessible
   - Test RLS policies

## Step 10: Production Configuration

For production deployment:

1. Update environment variables with production URLs
2. Set up proper CORS configuration
3. Configure backup schedules
4. Set up monitoring and alerts

## Security Considerations

### Environment Variables
- Keep `SUPABASE_SERVICE_KEY` secure
- Use different keys for development and production
- Rotate keys periodically

### Database Security
- All tables have RLS enabled
- Sensitive data is encrypted at rest
- Location data auto-deletes after 24 hours
- Regular cleanup of expired data

### Authentication
- Email verification required
- OAuth providers configured
- Anonymous access available
- Session management enabled

## Troubleshooting

### Common Issues

1. **Migration fails**: Check if you have the necessary permissions
2. **RLS policies not working**: Verify policies are enabled
3. **Storage access denied**: Check bucket policies
4. **Webhook not working**: Verify endpoint URL and secret

### Support

- Check Supabase documentation: https://supabase.com/docs
- Review PhasePals codebase for implementation examples
- Contact support if issues persist