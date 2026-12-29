<script setup lang="ts">
import { skills, ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <section id="skills" class="scroll-mt-20">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading :kicker="ui.skillsKicker[locale]" :title="ui.skillsTitle[locale]" />
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SkillGroupCard v-for="(group, i) in skills" :key="group.title.en" :group="group" :index="i" />
      </div>
    </div>
  </section>
</template>
