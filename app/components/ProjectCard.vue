<script setup lang="ts">
import { ui, type Project } from '~/data/portfolio'

defineProps<{ project: Project, index?: number }>()
const { locale } = useLocale()

function linkLabel(link: Project['links'][number]) {
  const store = link.store === 'google' ? 'Google Play' : 'App Store'
  return link.variant ? `${store} · ${ui[link.variant][locale.value]}` : store
}
</script>

<template>
  <Card
    v-reveal="(index ?? 0) % 3 * 90"
    class="overflow-hidden rounded-3xl border border-slate-200 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800"
    :pt="{ body: { class: 'p-0' }, content: { class: 'p-0' } }"
  >
    <template #content>
      <div :class="['relative h-48 overflow-hidden bg-gradient-to-br', project.gradient]">
        <img :src="project.image" :alt="`${project.name} app screenshot`" loading="lazy" class="size-full object-cover">
        <img :src="project.icon" :alt="`${project.name} app icon`" loading="lazy" class="absolute bottom-3 start-3 size-12 rounded-xl shadow-lg ring-2 ring-white/80">
      </div>
      <div class="p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-[1.1875rem] font-bold" dir="ltr">{{ project.name }}</h3>
          <Tag severity="success" rounded :value="`${project.downloads} ${ui.downloads[locale]}`" icon="pi pi-download" />
        </div>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {{ project.description[locale] }}
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <Button
            v-for="link in project.links" :key="link.url" as="a" :href="link.url"
            target="_blank" rel="noopener" size="small" outlined severity="secondary"
            class="min-h-11" :label="linkLabel(link)"
            :icon="link.store === 'google' ? 'pi pi-android' : 'pi pi-apple'"
          />
        </div>
      </div>
    </template>
  </Card>
</template>
