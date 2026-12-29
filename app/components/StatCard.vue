<script setup lang="ts">
defineProps<{ value: string, label: string }>()
</script>

<template>
  <Card class="rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800">
    <template #content>
      <p class="flex justify-start text-[2rem] font-extrabold"><span dir="ltr">{{ value }}</span></p>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ label }}</p>
    </template>
  </Card>
</template>
