<script setup lang="ts">
import { contact, ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <section id="about" class="hero-glow scroll-mt-20">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Tag v-reveal severity="secondary" rounded class="px-3 py-1.5">
        <span class="me-2 inline-block size-2 rounded-full bg-teal-500" />{{ ui.badge[locale] }}
      </Tag>
      <h1 v-reveal="80" class="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">{{ contact.name }}</h1>
      <p v-reveal="160" class="text-gradient mt-2 text-3xl font-extrabold sm:text-[2.5rem]">{{ ui.title[locale] }}</p>
      <p v-reveal="240" class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        {{ ui.profile[locale] }}
      </p>
      <div v-reveal="320" class="mt-8 flex flex-wrap gap-3">
        <Button as="a" href="#projects" rounded class="min-h-11 px-6" :label="ui.viewProjects[locale]" icon="pi pi-arrow-down" />
        <Button as="a" :href="contact.github" target="_blank" rel="noopener" rounded outlined severity="secondary" class="min-h-11 px-6" label="GitHub" icon="pi pi-github" />
        <Button as="a" :href="contact.linkedin" target="_blank" rel="noopener" rounded outlined severity="secondary" class="min-h-11 px-6" label="LinkedIn" icon="pi pi-linkedin" />
      </div>
      <div class="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard
          v-for="(stat, i) in ui.stats" :key="stat.value" v-reveal="400 + i * 90"
          :value="stat.value" :label="stat.label[locale]"
          :class="i === 2 ? 'col-span-2 md:col-span-1' : ''"
        />
      </div>
    </div>
  </section>
</template>
