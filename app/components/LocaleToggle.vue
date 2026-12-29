<script setup lang="ts">
const { locale, toggle } = useLocale()
</script>

<template>
  <Button
    severity="secondary" variant="text" rounded
    class="min-h-11 min-w-11 font-bold"
    :aria-label="locale === 'en' ? 'التبديل إلى العربية' : 'Switch to English'"
    @click="toggle"
  >
    {{ locale === 'en' ? 'عربي' : 'EN' }}
  </Button>
</template>
