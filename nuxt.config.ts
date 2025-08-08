// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxt/scripts',
    '@nuxtjs/supabase',
    'nuxt-mcp',
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/icon',
  ],
  devtools: { enabled: true },
  app: {
    head: {
      title: 'PhasePals - Women\'s Cycle-Aware Friendship App',
      meta: [
        { name: 'description', content: 'A privacy-first, women-only friend-finding app that matches users based on menstrual cycle patterns, symptoms, and life goals.' },
        { name: 'keywords', content: 'women\'s health, menstrual cycle, friendship, privacy, community, cycle tracking' },
      ],
    },
  },
  css: ['~/assets/css/tailwind.css'],
  colorMode: {
    classSuffix: '',
  },
  runtimeConfig: {
    openaiApiKey: process.env.OPENAI_API_KEY,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    public: {
      stripePriceId: process.env.STRIPE_PRICE_ID,
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    },
  },
  compatibilityDate: '2025-05-15',
  vite: {
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      include: ['debug'],
    },
    esbuild: {
      drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
    },
    css: {
      devSourcemap: true,
    },
    build: {
      sourcemap: process.env.NODE_ENV === 'development',
    },
  },
  eslint: {
    config: {
      stylistic: {
        indent: 2,
        quotes: 'single',
        semi: true,
      },
    },
  },
  icon: {
    serverBundle: {
      collections: ['lucide'],
    },
  },
  shadcn: {
    prefix: 'U',
  },
  supabase: {
    redirect: false,
  },
});
