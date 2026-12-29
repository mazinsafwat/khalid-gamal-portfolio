<script setup lang="ts">
import { ui, type Project } from '~/data/portfolio'

defineProps<{ project: Project }>()
const { locale } = useLocale()

function linkLabel(link: Project['links'][number]) {
  const store = link.store === 'google' ? 'Google Play' : 'App Store'
  return link.variant ? `${store} · ${ui[link.variant][locale.value]}` : store
}
</script>

<template>
  <Card
    class="overflow-hidden rounded-3xl border border-slate-200 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800"
    :pt="{ body: { class: 'p-0' }, content: { class: 'p-0' } }"
  >
    <template #content>
      <div :class="['flex h-36 items-center justify-center bg-gradient-to-br', project.gradient]">
        <Avatar :label="project.name.charAt(0)" size="xlarge" shape="circle" class="bg-white/20 text-3xl font-extrabold text-white" />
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
