<script setup lang="ts">
import type { SkillGroup } from '~/data/portfolio'

defineProps<{ group: SkillGroup, index?: number }>()
const { locale } = useLocale()
</script>

<template>
  <Card
    v-reveal="(index ?? 0) % 3 * 80"
    class="rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800"
  >
    <template #content>
      <h3 class="flex items-center gap-2 font-bold">
        <i :class="[group.icon, 'text-sky-700 dark:text-sky-300']" />{{ group.title[locale] }}
      </h3>
      <div class="mt-4 flex flex-wrap gap-2">
        <Chip v-for="item in group.items[locale]" :key="item" :label="item" class="text-sm" />
      </div>
    </template>
  </Card>
</template>
