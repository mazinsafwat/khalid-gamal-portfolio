<script setup lang="ts">
import { experience, ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <section id="experience" class="scroll-mt-20 bg-white dark:bg-[#0e1830]">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading :kicker="ui.experienceKicker[locale]" :title="ui.experienceTitle[locale]" />
      <Timeline :value="experience" class="max-w-3xl" :pt="{ eventOpposite: { class: 'hidden' } }">
        <template #marker>
          <span class="flex size-9 items-center justify-center rounded-full bg-sky-700 text-white dark:bg-sky-300 dark:text-sky-950">
            <i class="pi pi-briefcase text-sm" />
          </span>
        </template>
        <template #content="{ item }">
          <Card v-reveal class="mb-8 rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800">
            <template #content>
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="text-[1.1875rem] font-bold">{{ item.role[locale] }} · <span dir="ltr">{{ item.company }}</span></h3>
                <Tag severity="secondary" rounded :value="item.period[locale]" />
              </div>
              <ul class="mt-3 list-disc space-y-1.5 ps-5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                <li v-for="point in item.points[locale]" :key="point">{{ point }}</li>
              </ul>
            </template>
          </Card>
        </template>
      </Timeline>
    </div>
  </section>
</template>
