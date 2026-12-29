<script setup lang="ts">
import { ui } from '~/data/portfolio'

const { locale } = useLocale()
useSeoMeta({
  title: () => ui.seoTitle[locale.value],
  description: () => ui.seoDescription[locale.value],
  ogTitle: () => ui.seoTitle[locale.value],
  ogDescription: () => ui.seoDescription[locale.value],
  ogType: 'website',
})
</script>

<template>
  <div>
    <AppHeader />
    <main>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>
