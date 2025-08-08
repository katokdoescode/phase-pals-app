<template>
  <div class="min-h-screen bg-background">
    <!-- Progress Bar -->
    <div class="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div class="max-w-4xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between mb-2">
          <h1 class="text-xl font-semibold">Complete Your Profile</h1>
          <Button variant="ghost" size="sm" @click="skipOnboarding">
            Skip for now
          </Button>
        </div>
        <div class="flex items-center gap-2">
          <div
            v-for="(step, index) in steps"
            :key="step.id"
            class="flex items-center"
          >
            <div
              :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                currentStep >= index + 1
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              ]"
            >
              {{ index + 1 }}
            </div>
            <span class="ml-2 text-sm font-medium">{{ step.title }}</span>
            <div
              v-if="index < steps.length - 1"
              :class="[
                'w-16 h-1 mx-4',
                currentStep > index + 1 ? 'bg-primary' : 'bg-muted'
              ]"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Onboarding Content -->
    <div class="max-w-4xl mx-auto px-4 py-8">
      <div class="bg-card rounded-lg border border-border p-6">
        <!-- Step 1: Basic Information -->
        <div v-if="currentStep === 1" class="space-y-6">
          <div class="text-center space-y-2">
            <h2 class="text-2xl font-bold">Tell us about yourself</h2>
            <p class="text-muted-foreground">
              Help us understand you better for meaningful connections
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="space-y-2">
                <Label for="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  v-model="formData.displayName"
                  placeholder="How should we call you?"
                  :disabled="loading"
                />
                <p class="text-xs text-muted-foreground">
                  This is how other users will see you
                </p>
              </div>

              <div class="space-y-2">
                <Label for="username">Username</Label>
                <Input
                  id="username"
                  v-model="formData.username"
                  placeholder="Choose a unique username"
                  :disabled="loading"
                />
                <p class="text-xs text-muted-foreground">
                  For your profile URL: phasepals.app/@username
                </p>
              </div>

              <div class="space-y-2">
                <Label for="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  v-model="formData.dateOfBirth"
                  type="date"
                  :disabled="loading"
                />
                <p class="text-xs text-muted-foreground">
                  You must be 18 or older to use PhasePals
                </p>
              </div>
            </div>

            <div class="space-y-4">
              <div class="space-y-2">
                <Label for="bio">Bio</Label>
                <Textarea
                  id="bio"
                  v-model="formData.bio"
                  placeholder="Tell us about yourself, your interests, and what you're looking for..."
                  rows="4"
                  :disabled="loading"
                />
                <p class="text-xs text-muted-foreground">
                  {{ formData.bio.length }}/300 characters
                </p>
              </div>

              <div class="space-y-2">
                <Label>Profile Picture</Label>
                <div class="flex items-center gap-4">
                  <Avatar class="w-20 h-20">
                    <AvatarImage :src="formData.avatarUrl" />
                    <AvatarFallback class="text-lg">
                      {{ formData.displayName?.[0]?.toUpperCase() || 'P' }}
                    </AvatarFallback>
                  </Avatar>
                  <Button variant="outline" @click="uploadAvatar">
                    <Icon name="lucide:upload" class="mr-2 h-4 w-4" />
                    Upload Photo
                  </Button>
                </div>
                <p class="text-xs text-muted-foreground">
                  Optional - Helps others recognize you
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 2: Cycle Information -->
        <div v-if="currentStep === 2" class="space-y-6">
          <div class="text-center space-y-2">
            <h2 class="text-2xl font-bold">Your Cycle Information</h2>
            <p class="text-muted-foreground">
              This helps us match you with women who understand your rhythm
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="space-y-2">
                <Label for="cycleLength">Average Cycle Length</Label>
                <div class="flex items-center gap-2">
                  <Input
                    id="cycleLength"
                    v-model.number="formData.cycleLength"
                    type="number"
                    min="15"
                    max="45"
                    placeholder="28"
                    :disabled="loading"
                  />
                  <span class="text-sm text-muted-foreground">days</span>
                </div>
                <p class="text-xs text-muted-foreground">
                  Typical range: 21-35 days
                </p>
              </div>

              <div class="space-y-2">
                <Label for="periodLength">Period Length</Label>
                <div class="flex items-center gap-2">
                  <Input
                    id="periodLength"
                    v-model.number="formData.periodLength"
                    type="number"
                    min="1"
                    max="15"
                    placeholder="5"
                    :disabled="loading"
                  />
                  <span class="text-sm text-muted-foreground">days</span>
                </div>
                <p class="text-xs text-muted-foreground">
                  Typical range: 3-7 days
                </p>
              </div>

              <div class="space-y-2">
                <Label for="lastPeriodStart">Last Period Start Date</Label>
                <Input
                  id="lastPeriodStart"
                  v-model="formData.lastPeriodStart"
                  type="date"
                  :disabled="loading"
                />
                <p class="text-xs text-muted-foreground">
                  This helps us track your current phase
                </p>
              </div>
            </div>

            <div class="space-y-4">
              <div class="space-y-2">
                <Label>Common Symptoms</Label>
                <div class="grid grid-cols-2 gap-2">
                  <div
                    v-for="symptom in commonSymptoms"
                    :key="symptom.id"
                    class="flex items-center space-x-2"
                  >
                    <Checkbox
                      :id="symptom.id"
                      v-model:checked="formData.symptoms[symptom.id]"
                      :disabled="loading"
                    />
                    <Label :for="symptom.id" class="text-sm">
                      {{ symptom.label }}
                    </Label>
                  </div>
                </div>
              </div>

              <div class="space-y-2">
                <Label for="currentPhase">Current Phase (if known)</Label>
                <Select v-model="formData.currentPhase">
                  <SelectTrigger>
                    <SelectValue placeholder="Select your current phase" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="menstrual">Menstrual</SelectItem>
                    <SelectItem value="follicular">Follicular</SelectItem>
                    <SelectItem value="ovulatory">Ovulatory</SelectItem>
                    <SelectItem value="luteal">Luteal</SelectItem>
                    <SelectItem value="unknown">Not sure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3: Preferences & Goals -->
        <div v-if="currentStep === 3" class="space-y-6">
          <div class="text-center space-y-2">
            <h2 class="text-2xl font-bold">Your Preferences & Goals</h2>
            <p class="text-muted-foreground">
              Help us find the right connections for you
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="space-y-2">
                <Label>Life Goals</Label>
                <div class="grid grid-cols-1 gap-2">
                  <div
                    v-for="goal in lifeGoals"
                    :key="goal.id"
                    class="flex items-center space-x-2"
                  >
                    <Checkbox
                      :id="goal.id"
                      v-model:checked="formData.lifeGoals[goal.id]"
                      :disabled="loading"
                    />
                    <Label :for="goal.id" class="text-sm">
                      {{ goal.label }}
                    </Label>
                  </div>
                </div>
              </div>

              <div class="space-y-2">
                <Label>Interests</Label>
                <div class="grid grid-cols-1 gap-2">
                  <div
                    v-for="interest in interests"
                    :key="interest.id"
                    class="flex items-center space-x-2"
                  >
                    <Checkbox
                      :id="interest.id"
                      v-model:checked="formData.interests[interest.id]"
                      :disabled="loading"
                    />
                    <Label :for="interest.id" class="text-sm">
                      {{ interest.label }}
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div class="space-y-2">
                <Label for="relationshipStatus">Relationship Status</Label>
                <Select v-model="formData.relationshipStatus">
                  <SelectTrigger>
                    <SelectValue placeholder="Select your status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="dating">Dating</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="engaged">Engaged</SelectItem>
                    <SelectItem value="complicated">It's complicated</SelectItem>
                    <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div class="space-y-2">
                <Label>Children</Label>
                <div class="space-y-2">
                  <div class="flex items-center space-x-2">
                    <Checkbox
                      id="hasChildren"
                      v-model:checked="formData.hasChildren"
                      :disabled="loading"
                    />
                    <Label for="hasChildren" class="text-sm">
                      I have children
                    </Label>
                  </div>
                  <div class="flex items-center space-x-2">
                    <Checkbox
                      id="wantsChildren"
                      v-model:checked="formData.wantsChildren"
                      :disabled="loading"
                    />
                    <Label for="wantsChildren" class="text-sm">
                      I want children (someday)
                    </Label>
                  </div>
                </div>
              </div>

              <div class="space-y-2">
                <Label for="activityLevel">Activity Level</Label>
                <Select v-model="formData.activityLevel">
                  <SelectTrigger>
                    <SelectValue placeholder="Select your activity level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (prefer quiet activities)</SelectItem>
                    <SelectItem value="moderate">Moderate (balanced)</SelectItem>
                    <SelectItem value="high">High (love being active)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 4: Privacy Settings -->
        <div v-if="currentStep === 4" class="space-y-6">
          <div class="text-center space-y-2">
            <h2 class="text-2xl font-bold">Privacy Settings</h2>
            <p class="text-muted-foreground">
              Control who can see your information and how you're matched
            </p>
          </div>

          <div class="space-y-6">
            <div class="space-y-4">
              <h3 class="text-lg font-semibold">Profile Visibility</h3>
              <div class="space-y-2">
                <RadioGroup v-model="formData.profileVisibility">
                  <div class="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="private" />
                    <Label for="private" class="text-sm">
                      Private - Only people you match with can see your profile
                    </Label>
                  </div>
                  <div class="flex items-center space-x-2">
                    <RadioGroupItem value="friends" id="friends" />
                    <Label for="friends" class="text-sm">
                      Friends - Your matches and circle members can see your profile
                    </Label>
                  </div>
                  <div class="flex items-center space-x-2">
                    <RadioGroupItem value="circles" id="circles" />
                    <Label for="circles" class="text-sm">
                      Circles - Members of your circles can see your profile
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div class="space-y-4">
              <h3 class="text-lg font-semibold">Data Sharing</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <Label for="showCycleData" class="text-sm font-medium">
                      Show cycle data in matches
                    </Label>
                    <p class="text-xs text-muted-foreground">
                      Let matches see your cycle phase for better compatibility
                    </p>
                  </div>
                  <Switch
                    id="showCycleData"
                    v-model="formData.showCycleData"
                    :disabled="loading"
                  />
                </div>

                <div class="flex items-center justify-between">
                  <div>
                    <Label for="allowLocationSharing" class="text-sm font-medium">
                      Allow location-based matching
                    </Label>
                    <p class="text-xs text-muted-foreground">
                      Find matches near you (location is ephemeral)
                    </p>
                  </div>
                  <Switch
                    id="allowLocationSharing"
                    v-model="formData.allowLocationSharing"
                    :disabled="loading"
                  />
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <h3 class="text-lg font-semibold">Matching Preferences</h3>
              <div class="space-y-2">
                <Label for="preferredDistance">Preferred Distance</Label>
                <div class="flex items-center gap-2">
                  <Input
                    id="preferredDistance"
                    v-model.number="formData.preferredDistance"
                    type="number"
                    min="1"
                    max="200"
                    placeholder="50"
                    :disabled="loading"
                  />
                  <span class="text-sm text-muted-foreground">kilometers</span>
                </div>
              </div>

              <div class="space-y-2">
                <Label for="matchPreference">Match Preference</Label>
                <Select v-model="formData.matchPreference">
                  <SelectTrigger>
                    <SelectValue placeholder="How would you like to be matched?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="similar">Similar cycle patterns</SelectItem>
                    <SelectItem value="complementary">Complementary phases</SelectItem>
                    <SelectItem value="any">Any compatible match</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8">
          <Button
            variant="outline"
            @click="previousStep"
            :disabled="currentStep === 1 || loading"
          >
            <Icon name="lucide:arrow-left" class="mr-2 h-4 w-4" />
            Previous
          </Button>
          <div class="flex gap-2">
            <Button
              v-if="currentStep < steps.length"
              @click="nextStep"
              :disabled="!isStepValid || loading"
            >
              {{ currentStep === steps.length ? 'Complete' : 'Next' }}
              <Icon name="lucide:arrow-right" class="ml-2 h-4 w-4" />
            </Button>
            <Button
              v-if="currentStep === steps.length"
              @click="completeOnboarding"
              :disabled="loading"
              class="bg-primary hover:bg-primary/90"
            >
              <Icon
                v-if="loading"
                name="lucide:loader-2"
                class="mr-2 h-4 w-4 animate-spin"
              />
              Complete Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '~/composables/useAuth';

// Components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Router
const router = useRouter();

// Auth composable
const { user, isAuthenticated } = useAuth();

// Loading state
const loading = ref(false);

// Steps configuration
const steps = [
  { id: 1, title: 'Basic Info' },
  { id: 2, title: 'Cycle Info' },
  { id: 3, title: 'Preferences' },
  { id: 4, title: 'Privacy' }
];

// Current step
const currentStep = ref(1);

// Form data
const formData = ref({
  // Basic info
  displayName: '',
  username: '',
  dateOfBirth: '',
  bio: '',
  avatarUrl: '',
  
  // Cycle info
  cycleLength: 28,
  periodLength: 5,
  lastPeriodStart: '',
  currentPhase: '',
  symptoms: {} as Record<string, boolean>,
  
  // Preferences
  lifeGoals: {} as Record<string, boolean>,
  interests: {} as Record<string, boolean>,
  relationshipStatus: '',
  hasChildren: false,
  wantsChildren: false,
  activityLevel: 'moderate',
  
  // Privacy settings
  profileVisibility: 'friends',
  showCycleData: false,
  allowLocationSharing: true,
  preferredDistance: 50,
  matchPreference: 'similar'
});

// Options
const commonSymptoms = [
  { id: 'cramps', label: 'Cramps' },
  { id: 'bloating', label: 'Bloating' },
  { id: 'headaches', label: 'Headaches' },
  { id: 'mood_swings', label: 'Mood swings' },
  { id: 'fatigue', label: 'Fatigue' },
  { id: 'breast_tenderness', label: 'Breast tenderness' },
  { id: 'nausea', label: 'Nausea' },
  { id: 'insomnia', label: 'Insomnia' }
];

const lifeGoals = [
  { id: 'career_growth', label: 'Career growth' },
  { id: 'starting_family', label: 'Starting a family' },
  { id: 'personal_development', label: 'Personal development' },
  { id: 'health_wellness', label: 'Health & wellness' },
  { id: 'travel', label: 'Travel' },
  { id: 'education', label: 'Education' },
  { id: 'creative_pursuits', label: 'Creative pursuits' },
  { id: 'community_involvement', label: 'Community involvement' }
];

const interests = [
  { id: 'fitness', label: 'Fitness' },
  { id: 'yoga', label: 'Yoga' },
  { id: 'meditation', label: 'Meditation' },
  { id: 'reading', label: 'Reading' },
  { id: 'cooking', label: 'Cooking' },
  { id: 'hiking', label: 'Hiking' },
  { id: 'art', label: 'Art' },
  { id: 'music', label: 'Music' },
  { id: 'movies', label: 'Movies' },
  { id: 'photography', label: 'Photography' }
];

// Computed
const isStepValid = computed(() => {
  switch (currentStep.value) {
    case 1:
      return formData.value.displayName.trim() && 
             formData.value.username.trim() && 
             formData.value.dateOfBirth;
    case 2:
      return formData.value.cycleLength && 
             formData.value.periodLength;
    case 3:
      return true; // All fields are optional
    case 4:
      return true; // All fields have defaults
    default:
      return false;
  }
});

// Methods
const nextStep = () => {
  if (currentStep.value < steps.length) {
    currentStep.value++;
  }
};

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const skipOnboarding = () => {
  router.push('/');
};

const uploadAvatar = () => {
  // Placeholder for avatar upload functionality
  console.log('Upload avatar functionality would go here');
};

const completeOnboarding = async () => {
  loading.value = true;
  
  try {
    // Prepare data for API
    const profileData = {
      displayName: formData.value.displayName,
      username: formData.value.username,
      dateOfBirth: formData.value.dateOfBirth,
      bio: formData.value.bio,
      avatarUrl: formData.value.avatarUrl,
      
      // Cycle data
      cycleLength: formData.value.cycleLength,
      periodLength: formData.value.periodLength,
      lastPeriodStart: formData.value.lastPeriodStart,
      currentPhase: formData.value.currentPhase,
      symptoms: Object.entries(formData.value.symptoms)
        .filter(([_, value]) => value)
        .map(([key, _]) => key),
      
      // Preferences
      lifeGoals: Object.entries(formData.value.lifeGoals)
        .filter(([_, value]) => value)
        .map(([key, _]) => key),
      interests: Object.entries(formData.value.interests)
        .filter(([_, value]) => value)
        .map(([key, _]) => key),
      relationshipStatus: formData.value.relationshipStatus,
      hasChildren: formData.value.hasChildren,
      wantsChildren: formData.value.wantsChildren,
      activityLevel: formData.value.activityLevel,
      
      // Privacy settings
      profileVisibility: formData.value.profileVisibility,
      showCycleData: formData.value.showCycleData,
      preferredDistance: formData.value.preferredDistance,
      matchPreference: formData.value.matchPreference
    };

    // Send data to backend
    const response = await fetch('/api/onboarding/complete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });

    if (response.ok) {
      // Redirect to dashboard or home
      router.push('/dashboard');
    } else {
      console.error('Failed to complete onboarding');
    }
  } catch (error) {
    console.error('Error completing onboarding:', error);
  } finally {
    loading.value = false;
  }
};

// Initialize form data
onMounted(() => {
  // Initialize symptoms object
  commonSymptoms.forEach(symptom => {
    formData.value.symptoms[symptom.id] = false;
  });
  
  // Initialize life goals object
  lifeGoals.forEach(goal => {
    formData.value.lifeGoals[goal.id] = false;
  });
  
  // Initialize interests object
  interests.forEach(interest => {
    formData.value.interests[interest.id] = false;
  });
  
  // Pre-fill display name from auth if available
  if (user.value?.user_metadata?.full_name) {
    formData.value.displayName = user.value.user_metadata.full_name;
  }
});
</script>