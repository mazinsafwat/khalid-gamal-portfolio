<script setup lang="ts">
import { ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <section id="education" class="scroll-mt-20 bg-white dark:bg-[#0e1830]">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading :kicker="ui.educationKicker[locale]" :title="ui.educationTitle[locale]" />
      <Card v-reveal class="max-w-3xl rounded-3xl border border-slate-200 shadow-sm dark:border-slate-800">
        <template #content>
          <div class="flex flex-wrap items-start gap-4">
            <span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-teal-500 text-white">
              <i class="pi pi-graduation-cap text-xl" />
            </span>
            <div class="min-w-0">
              <h3 class="text-[1.1875rem] font-bold">{{ ui.degree[locale] }}</h3>
              <p class="mt-1 text-slate-600 dark:text-slate-300">{{ ui.university[locale] }}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                <Tag severity="success" rounded :value="ui.grade[locale]" icon="pi pi-check" />
                <Tag severity="info" rounded :value="ui.graduation[locale]" icon="pi pi-star" />
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </section>
</template>
