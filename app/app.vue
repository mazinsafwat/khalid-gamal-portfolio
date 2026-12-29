<script setup lang="ts">
const { locale } = useLocale()
useHead({
  htmlAttrs: {
    lang: () => locale.value,
    dir: () => (locale.value === 'ar' ? 'rtl' : 'ltr'),
  },
})
</script>

<template>
  <NuxtPage />
</template>
