<script setup lang="ts">
const { dark, toggle } = useTheme()
</script>

<template>
  <Button
    :icon="dark ? 'pi pi-sun' : 'pi pi-moon'"
    severity="secondary" variant="text" rounded
    class="min-h-11 min-w-11"
    :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="toggle"
  />
</template>
