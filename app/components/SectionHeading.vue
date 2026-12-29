<script setup lang="ts">
defineProps<{ kicker: string, title: string }>()
</script>

<template>
  <div v-reveal class="mb-10">
    <p class="text-sm font-bold tracking-widest text-sky-700 uppercase dark:text-sky-300">{{ kicker }}</p>
    <h2 class="mt-2 text-3xl font-extrabold tracking-tight sm:text-[2.5rem]">{{ title }}</h2>
  </div>
</template>
