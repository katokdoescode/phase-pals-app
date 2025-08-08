<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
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
              @click="goToMatches"
            >
              <Icon name="lucide:users" class="mr-2 h-4 w-4" />
              Matches
            </Button>
            <Button
              variant="ghost"
              size="sm"
              @click="goToCircles"
            >
              <Icon name="lucide:circle" class="mr-2 h-4 w-4" />
              Circles
            </Button>
            <AuthDialog />
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Left Column - Profile & Cycle Info -->
        <div class="lg:col-span-1 space-y-6">
          <!-- Profile Card -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon name="lucide:user" class="h-5 w-5" />
                Your Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <Avatar class="w-16 h-16">
                    <AvatarImage :src="userProfile?.avatar_url" />
                    <AvatarFallback class="text-lg">
                      {{ userProfile?.display_name?.[0]?.toUpperCase() || 'P' }}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 class="font-semibold">{{ userProfile?.display_name }}</h3>
                    <p class="text-sm text-muted-foreground">@{{ userProfile?.username }}</p>
                  </div>
                </div>
                <p class="text-sm text-muted-foreground">
                  {{ userProfile?.bio || 'No bio yet' }}
                </p>
                <Button variant="outline" class="w-full" @click="editProfile">
                  <Icon name="lucide:edit" class="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          <!-- Cycle Info Card -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon name="lucide:calendar" class="h-5 w-5" />
                Your Cycle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div class="space-y-4">
                <div v-if="cycleData">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Current Phase</span>
                    <Badge :variant="getPhaseVariant(cycleData.current_phase)">
                      {{ formatPhase(cycleData.current_phase) }}
                    </Badge>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Cycle Length</span>
                    <span class="text-sm font-medium">{{ cycleData.cycle_length }} days</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Period Length</span>
                    <span class="text-sm font-medium">{{ cycleData.period_length }} days</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Next Period</span>
                    <span class="text-sm font-medium">{{ formatDate(cycleData.predicted_next_period) }}</span>
                  </div>
                </div>
                <div v-else>
                  <p class="text-sm text-muted-foreground mb-3">
                    No cycle data yet
                  </p>
                  <Button variant="outline" class="w-full" @click="setupCycle">
                    <Icon name="lucide:plus" class="mr-2 h-4 w-4" />
                    Set Up Cycle Tracking
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <!-- Middle Column - Matches & Activity -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Welcome Card -->
          <Card>
            <CardHeader>
              <CardTitle>Welcome to PhasePals!</CardTitle>
              <CardDescription>
                You're all set up and ready to connect with women who understand your cycle journey.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div class="grid md:grid-cols-2 gap-4">
                <Button @click="findMatches" class="bg-primary hover:bg-primary/90">
                  <Icon name="lucide:search" class="mr-2 h-4 w-4" />
                  Find Matches
                </Button>
                <Button variant="outline" @click="joinCircles">
                  <Icon name="lucide:users" class="mr-2 h-4 w-4" />
                  Join Circles
                </Button>
              </div>
            </CardContent>
          </Card>

          <!-- Suggested Matches -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon name="lucide:heart" class="h-5 w-5" />
                Suggested Matches
              </CardTitle>
              <CardDescription>
                Women who might be a great fit based on your preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div v-if="suggestedMatches.length > 0" class="space-y-4">
                <div
                  v-for="match in suggestedMatches"
                  :key="match.id"
                  class="flex items-center gap-4 p-4 border border-border rounded-lg"
                >
                  <Avatar class="w-12 h-12">
                    <AvatarImage :src="match.avatar_url" />
                    <AvatarFallback>
                      {{ match.display_name?.[0]?.toUpperCase() || 'M' }}
                    </AvatarFallback>
                  </Avatar>
                  <div class="flex-1">
                    <h4 class="font-medium">{{ match.display_name }}</h4>
                    <p class="text-sm text-muted-foreground">
                      {{ match.compatibility_score }}% match
                    </p>
                  </div>
                  <Button size="sm" @click="viewMatch(match)">
                    View Profile
                  </Button>
                </div>
              </div>
              <div v-else class="text-center py-8">
                <Icon name="lucide:search" class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p class="text-muted-foreground mb-4">
                  No matches found yet
                </p>
                <Button @click="findMatches">
                  Find Your First Match
                </Button>
              </div>
            </CardContent>
          </Card>

          <!-- Recommended Circles -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Icon name="lucide:users" class="h-5 w-5" />
                Recommended Circles
              </CardTitle>
              <CardDescription>
                Join communities that match your interests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div v-if="recommendedCircles.length > 0" class="space-y-4">
                <div
                  v-for="circle in recommendedCircles"
                  :key="circle.id"
                  class="flex items-center gap-4 p-4 border border-border rounded-lg"
                >
                  <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="lucide:users" class="h-6 w-6 text-primary" />
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium">{{ circle.name }}</h4>
                    <p class="text-sm text-muted-foreground">{{ circle.description }}</p>
                    <p class="text-xs text-muted-foreground">
                      {{ circle.member_count }} members
                    </p>
                  </div>
                  <Button size="sm" @click="joinCircle(circle)">
                    Join
                  </Button>
                </div>
              </div>
              <div v-else class="text-center py-8">
                <Icon name="lucide:users" class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p class="text-muted-foreground mb-4">
                  No circles recommended yet
                </p>
                <Button @click="exploreCircles">
                  Explore Circles
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '~/composables/useAuth';

// Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AuthDialog from '@/components/AuthDialog.vue';

// Router
const router = useRouter();

// Auth composable
const { user, isAuthenticated } = useAuth();

// Data
const userProfile = ref(null);
const cycleData = ref(null);
const suggestedMatches = ref([]);
const recommendedCircles = ref([]);

// Methods
const editProfile = () => {
  router.push('/profile');
};

const setupCycle = () => {
  router.push('/cycle-setup');
};

const findMatches = () => {
  router.push('/matches');
};

const joinCircles = () => {
  router.push('/circles');
};

const exploreCircles = () => {
  router.push('/circles');
};

const viewMatch = (match: any) => {
  router.push(`/matches/${match.id}`);
};

const joinCircle = (circle: any) => {
  // Placeholder for joining circle logic
  console.log('Joining circle:', circle.name);
};

const goToMatches = () => {
  router.push('/matches');
};

const goToCircles = () => {
  router.push('/circles');
};

const getPhaseVariant = (phase: string) => {
  switch (phase) {
    case 'menstrual':
      return 'destructive';
    case 'follicular':
      return 'default';
    case 'ovulatory':
      return 'secondary';
    case 'luteal':
      return 'outline';
    default:
      return 'outline';
  }
};

const formatPhase = (phase: string) => {
  if (!phase) return 'Unknown';
  return phase.charAt(0).toUpperCase() + phase.slice(1);
};

const formatDate = (dateString: string) => {
  if (!dateString) return 'Not available';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

// Load user data
onMounted(async () => {
  if (!isAuthenticated.value) {
    router.push('/');
    return;
  }

  try {
    // Load user profile
    const profileResponse = await fetch('/api/user/profile');
    if (profileResponse.ok) {
      userProfile.value = await profileResponse.json();
    }

    // Load cycle data
    const cycleResponse = await fetch('/api/user/cycle-data');
    if (cycleResponse.ok) {
      cycleData.value = await cycleResponse.json();
    }

    // Load suggested matches (placeholder data)
    suggestedMatches.value = [];

    // Load recommended circles (placeholder data)
    recommendedCircles.value = [
      {
        id: '1',
        name: 'Cycle Newbies',
        description: 'For those just starting their cycle tracking journey',
        member_count: 234
      },
      {
        id: '2',
        name: 'Fitness Enthusiasts',
        description: 'Women who love staying active throughout their cycle',
        member_count: 156
      }
    ];
  } catch (error) {
    console.error('Error loading dashboard data:', error);
  }
});
</script>