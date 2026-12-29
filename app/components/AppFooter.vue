<script setup lang="ts">
import { ui } from '~/data/portfolio'

const { locale } = useLocale()
</script>

<template>
  <footer class="border-t border-slate-200 dark:border-slate-800">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-slate-600 sm:px-6 dark:text-slate-400">
      <p>{{ ui.footer[locale] }}</p>
      <Button as="a" href="#about" icon="pi pi-arrow-up" severity="secondary" variant="text" rounded class="min-h-11 min-w-11" aria-label="Back to top" />
    </div>
  </footer>
</template>
