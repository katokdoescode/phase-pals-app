<template>
  <div class="min-h-screen bg-background">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="text-center space-y-8">
          <div class="space-y-4">
            <h1 class="text-5xl md:text-6xl font-bold tracking-tight">
              <span class="text-primary">Find Your Cycle</span>
              <br>
              <span class="text-foreground">Soul Sisters</span>
            </h1>
            <p class="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A privacy-first, women-only friend-finding app that matches you based on similar menstrual cycle patterns,
              symptoms, and life goals. Finally, a community that truly understands your rhythm.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <AuthDialog v-model="isAuthDialogOpen" />
            <Button
              size="lg"
              class="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              Start Your Journey
              <Icon
                name="lucide:arrow-right"
                class="ml-2 h-4 w-4"
              />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="px-8 py-3"
            >
              Learn More
              <Icon
                name="lucide:info"
                class="ml-2 h-4 w-4"
              />
            </Button>
          </div>

          <div class="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div class="flex items-center gap-2">
              <Icon
                name="lucide:shield-check"
                class="h-4 w-4 text-primary"
              />
              <span>Privacy First</span>
            </div>
            <div class="flex items-center gap-2">
              <Icon
                name="lucide:users"
                class="h-4 w-4 text-primary"
              />
              <span>Women Only</span>
            </div>
            <div class="flex items-center gap-2">
              <Icon
                name="lucide:heart"
                class="h-4 w-4 text-primary"
              />
              <span>Science-Based</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Implementation Progress Section -->
    <section class="py-16 bg-muted/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-4 mb-12">
          <h2 class="text-3xl font-bold">
            Building PhasePals Together
          </h2>
          <p class="text-muted-foreground max-w-2xl mx-auto">
            We're actively developing PhasePals with privacy and community at our core.
            Track our progress and see what's coming next.
          </p>
        </div>
        <div class="max-w-4xl mx-auto">
          <ImplementationTodoList />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-4 mb-12">
          <h2 class="text-3xl font-bold">
            Designed for Your Cycle Journey
          </h2>
          <p class="text-muted-foreground max-w-2xl mx-auto">
            Every feature is crafted with your privacy, safety, and well-being in mind.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:heart"
                  class="h-5 w-5 text-primary"
                />
                Cycle-Aware Matching
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Connect with women who understand your cycle patterns and energy levels.
                Our evidence-based matching focuses on compatibility, not myths.
              </p>
            </CardContent>
          </Card>

          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:shield"
                  class="h-5 w-5 text-primary"
                />
                Privacy-First Design
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Your data stays yours. Pseudonymous profiles, optional anonymous signup,
                and granular privacy controls put you in charge.
              </p>
            </CardContent>
          </Card>

          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:users"
                  class="h-5 w-5 text-primary"
                />
                Supportive Circles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Join micro-communities for specific topics like "Severe cramps crew" or
                "Postpartum night-owls" with women who get it.
              </p>
            </CardContent>
          </Card>

          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:calendar"
                  class="h-5 w-5 text-primary"
                />
                Phase-Based Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Plan meetups that align with your current cycle phase and energy levels.
                From cozy movie nights to energizing group activities.
              </p>
            </CardContent>
          </Card>

          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:message-circle"
                  class="h-5 w-5 text-primary"
                />
                Secure Messaging
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Chat safely with built-in photo-blur, reporting tools, and moderation.
                Connect at your own pace with peace of mind.
              </p>
            </CardContent>
          </Card>

          <Card class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon
                  name="lucide:smartphone"
                  class="h-5 w-5 text-primary"
                />
                Health Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Optionally import cycle data from Apple Health. Your metrics stay on your device
                until you choose to share them.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Target Audience Section -->
    <section class="py-16 bg-muted/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-4 mb-12">
          <h2 class="text-3xl font-bold">
            Who Is PhasePals For?
          </h2>
          <p class="text-muted-foreground max-w-2xl mx-auto">
            We're building this for specific women who deserve understanding and support.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card class="bg-card/50">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span class="text-primary-foreground text-sm font-bold">A</span>
                </div>
                Meet Anna, 27
              </CardTitle>
              <CardDescription>Urban Professional</CardDescription>
            </CardHeader>
            <CardContent class="space-y-3">
              <p class="text-muted-foreground">
                "I have irregular cycles and feel like no one understands what I'm going through.
                I just want friends who get why I sometimes need to cancel plans last minute."
              </p>
              <div class="flex flex-wrap gap-2">
                <Badge variant="secondary">
                  Irregular cycles
                </Badge>
                <Badge variant="secondary">
                  Career-focused
                </Badge>
                <Badge variant="secondary">
                  Seeks understanding
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card class="bg-card/50">
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span class="text-primary-foreground text-sm font-bold">M</span>
                </div>
                Meet Maya, 34
              </CardTitle>
              <CardDescription>TTC Journey</CardDescription>
            </CardHeader>
            <CardContent class="space-y-3">
              <p class="text-muted-foreground">
                "I'm trying to conceive and would love to connect with other women in the same life stage.
                Having a supportive community during this emotional journey means everything."
              </p>
              <div class="flex flex-wrap gap-2">
                <Badge variant="secondary">
                  TTC
                </Badge>
                <Badge variant="secondary">
                  Family planning
                </Badge>
                <Badge variant="secondary">
                  Wants support
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="space-y-6">
          <h2 class="text-3xl font-bold">
            Ready to Find Your Cycle Sisters?
          </h2>
          <p class="text-muted-foreground text-lg">
            Join our waitlist and be the first to know when we launch.
            We're building this carefully with your privacy and safety as our top priority.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              class="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              Join Waitlist
              <Icon
                name="lucide:mail"
                class="ml-2 h-4 w-4"
              />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="px-8 py-3"
            >
              Follow Our Journey
              <Icon
                name="lucide:twitter"
                class="ml-2 h-4 w-4"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ImplementationTodoList from '@/components/ImplementationTodoList.vue';
import AuthDialog from '@/components/AuthDialog.vue';

const isAuthDialogOpen = ref(false);
</script>
