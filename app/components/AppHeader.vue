<script setup lang="ts">
import { ui } from '~/data/portfolio'

const { locale } = useLocale()
const drawer = ref(false)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-[#0b1220]/85">
    <div class="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
      <a href="#about" class="text-[1.375rem] font-extrabold tracking-tight">
        Khalid<span class="text-sky-600 dark:text-sky-400">.</span>
      </a>
      <nav class="mx-auto hidden items-center gap-1 lg:flex" aria-label="Main">
        <Button
          v-for="item in ui.nav" :key="item.id" as="a" :href="`#${item.id}`"
          severity="secondary" variant="text" class="min-h-11"
          :label="item.label[locale]"
        />
      </nav>
      <div class="ms-auto flex items-center gap-1 lg:ms-0">
        <LocaleToggle />
        <ThemeToggle />
        <Button as="a" href="#contact" rounded class="ms-1 hidden min-h-11 sm:inline-flex" :label="ui.contact[locale]" />
        <Button
          icon="pi pi-bars" severity="secondary" variant="text" rounded
          class="min-h-11 min-w-11 lg:hidden" aria-label="Open menu"
          @click="drawer = true"
        />
      </div>
    </div>
    <Drawer v-model:visible="drawer" :position="locale === 'ar' ? 'right' : 'left'" header="Khalid.">
      <nav class="flex flex-col gap-1" aria-label="Mobile">
        <Button
          v-for="item in ui.nav" :key="item.id" as="a" :href="`#${item.id}`"
          severity="secondary" variant="text" class="min-h-11 justify-start"
          :label="item.label[locale]" @click="drawer = false"
        />
      </nav>
    </Drawer>
  </header>
</template>
