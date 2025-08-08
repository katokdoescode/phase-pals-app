<template>
  <Card class="w-full">
    <CardHeader>
      <CardTitle class="flex items-center gap-2">
        <Icon
          name="lucide:check-square"
          class="h-5 w-5"
        />
        Implementation Progress
      </CardTitle>
      <CardDescription>
        Track the development progress of PhasePals features
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div class="space-y-4">
        <div class="flex items-center justify-between mb-4">
          <span class="text-sm font-medium">Overall Progress</span>
          <span class="text-sm text-muted-foreground">{{ completedCount }} / {{ totalCount }}</span>
        </div>
        <div class="w-full bg-secondary rounded-full h-2">
          <div
            class="bg-primary h-2 rounded-full transition-all duration-300"
            :style="{ width: `${progressPercentage}%` }"
          />
        </div>

        <div class="space-y-2 mt-6">
          <div
            v-for="category in categories"
            :key="category.name"
            class="space-y-2"
          >
            <h4 class="font-medium text-sm flex items-center gap-2">
              <Icon
                :name="category.icon"
                class="h-4 w-4"
              />
              {{ category.name }}
            </h4>
            <div class="ml-6 space-y-1">
              <div
                v-for="item in category.items"
                :key="item.id"
                class="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors"
              >
                <Checkbox
                  :checked="item.completed"
                  class="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  @update:checked="toggleItem(item.id)"
                />
                <span
                  class="text-sm flex-1"
                  :class="{ 'line-through text-muted-foreground': item.completed }"
                >
                  {{ item.title }}
                </span>

                <Badge
                  :variant="item.priority === 'high' ? 'destructive' : item.priority === 'medium' ? 'default' : 'secondary'"
                  class="text-xs"
                >
                  {{ item.priority }}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

interface TodoCategory {
  name: string;
  icon: string;
  items: TodoItem[];
}

const categories = ref<TodoCategory[]>([
  {
    name: 'Core Infrastructure',
    icon: 'lucide:database',
    items: [
      { id: '1', title: 'Nuxt 4 project setup', completed: true, priority: 'high' },
      { id: '2', title: 'TypeScript configuration', completed: true, priority: 'high' },
      { id: '3', title: 'Tailwind CSS v4 setup', completed: true, priority: 'high' },
      { id: '4', title: 'Shadcn/Nuxt components', completed: true, priority: 'high' },
      { id: '5', title: 'PhasePals design system', completed: true, priority: 'high' },
    ],
  },
  {
    name: 'Authentication & Security',
    icon: 'lucide:shield',
    items: [
      { id: '6', title: 'Supabase authentication setup', completed: false, priority: 'high' },
      { id: '7', title: 'Anonymous signup option', completed: false, priority: 'high' },
      { id: '8', title: 'Women-only verification system', completed: false, priority: 'high' },
      { id: '9', title: 'Privacy controls implementation', completed: false, priority: 'medium' },
      { id: '10', title: 'Data encryption setup', completed: false, priority: 'medium' },
    ],
  },
  {
    name: 'Core Features',
    icon: 'lucide:heart',
    items: [
      { id: '11', title: 'User profile creation', completed: false, priority: 'high' },
      { id: '12', title: 'Cycle tracking system', completed: false, priority: 'high' },
      { id: '13', title: 'Phase calculation algorithm', completed: false, priority: 'high' },
      { id: '14', title: 'Matching algorithm', completed: false, priority: 'high' },
      { id: '15', title: 'Circle creation & management', completed: false, priority: 'medium' },
      { id: '16', title: 'Secure messaging system', completed: false, priority: 'medium' },
      { id: '17', title: 'Event planning features', completed: false, priority: 'low' },
    ],
  },
  {
    name: 'UI/UX Components',
    icon: 'lucide:palette',
    items: [
      { id: '18', title: 'Main landing page', completed: true, priority: 'medium' },
      { id: '19', title: 'Onboarding flow', completed: false, priority: 'high' },
      { id: '20', title: 'Dashboard design', completed: false, priority: 'medium' },
      { id: '21', title: 'Mobile responsive design', completed: false, priority: 'medium' },
      { id: '22', title: 'Accessibility features', completed: false, priority: 'low' },
    ],
  },
  {
    name: 'Integrations',
    icon: 'lucide:plug',
    items: [
      { id: '23', title: 'Stripe payment integration', completed: false, priority: 'medium' },
      { id: '24', title: 'OpenAI API integration', completed: false, priority: 'medium' },
      { id: '25', title: 'HealthKit integration', completed: false, priority: 'low' },
      { id: '26', title: 'Email notifications', completed: false, priority: 'low' },
    ],
  },
  {
    name: 'Testing & Deployment',
    icon: 'lucide:rocket',
    items: [
      { id: '27', title: 'Unit tests setup', completed: false, priority: 'medium' },
      { id: '28', title: 'E2E testing', completed: false, priority: 'medium' },
      { id: '29', title: 'Production deployment', completed: false, priority: 'low' },
      { id: '30', title: 'Monitoring setup', completed: false, priority: 'low' },
    ],
  },
]);

const toggleItem = (itemId: string) => {
  for (const category of categories.value) {
    const item = category.items.find(i => i.id === itemId);
    if (item) {
      item.completed = !item.completed;
      break;
    }
  }
};

const totalCount = computed(() => {
  return categories.value.reduce((total, category) => total + category.items.length, 0);
});

const completedCount = computed(() => {
  return categories.value.reduce((total, category) =>
    total + category.items.filter(item => item.completed).length, 0,
  );
});

const progressPercentage = computed(() => {
  return totalCount.value > 0 ? Math.round((completedCount.value / totalCount.value) * 100) : 0;
});
</script>
