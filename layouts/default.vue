<template>
  <div>
    <header class="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50  mx-auto py-4 flex items-center justify-between">
      <nav class="w-full">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon
                  name="lucide:heart"
                  class="h-5 w-5 text-primary-foreground"
                />
              </div>
              <span class="font-bold text-xl">PhasePals</span>
            </div>
            <div class="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
              >
                Features
              </Button>
              <Button
                variant="ghost"
                size="sm"
              >
                Privacy
              </Button>
              <Button
                variant="ghost"
                size="sm"
              >
                About
              </Button>
              <div class="flex items-center gap-2">
                <AuthDialog />
                <ColorMode />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
    <main class="container mx-auto flex-1">
      <slot />
    </main>
    <!-- Footer -->
    <footer class="border-t border-border bg-card/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Icon
                name="lucide:heart"
                class="h-3 w-3 text-primary-foreground"
              />
            </div>
            <span class="font-semibold">PhasePals</span>
          </div>
          <div class="flex items-center gap-6 text-sm text-muted-foreground">
            <NuxtLink
              to="/privacy"
              class="hover:text-primary transition-colors"
            >Privacy Policy</NuxtLink>
            <NuxtLink
              to="/terms"
              class="hover:text-primary transition-colors"
            >Terms of Service</NuxtLink>
            <a
              href="#"
              class="hover:text-primary transition-colors"
            >Contact</a>
          </div>
          <div class="text-sm text-muted-foreground">
            Built with ❤️ for women, by women
          </div>
        </div>
      </div>
    </footer>
    <CookieConsentModal />
  </div>
</template>
