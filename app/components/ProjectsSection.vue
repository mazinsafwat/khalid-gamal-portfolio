<script setup lang="ts">
import { projects, ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <section id="projects" class="scroll-mt-20">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading :kicker="ui.projectsKicker[locale]" :title="ui.projectsTitle[locale]" />
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="(project, i) in projects" :key="project.name" :project="project" :index="i" />
      </div>
    </div>
  </section>
</template>
