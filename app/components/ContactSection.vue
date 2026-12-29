<script setup lang="ts">
import { contact, ui } from '~/data/portfolio'

const { locale } = useLocale()
const channels = computed(() => [
  { icon: 'pi pi-envelope', label: contact.email, href: `mailto:${contact.email}`, dir: 'ltr' },
  { icon: 'pi pi-phone', label: contact.phone, href: `tel:${contact.phone}`, dir: 'ltr' },
  { icon: 'pi pi-map-marker', label: ui.location[locale.value], href: '#contact', dir: undefined },
  { icon: 'pi pi-github', label: 'GitHub', href: contact.github, dir: 'ltr' },
  { icon: 'pi pi-linkedin', label: 'LinkedIn', href: contact.linkedin, dir: 'ltr' },
])
</script>

<template>
  <section id="contact" class="hero-glow scroll-mt-20">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading :kicker="ui.contactKicker[locale]" :title="ui.contactTitle[locale]" />
      <p v-reveal class="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{{ ui.contactText[locale] }}</p>
      <div v-reveal="120" class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          v-for="channel in channels" :key="channel.label" as="a" :href="channel.href"
          :target="channel.href.startsWith('http') ? '_blank' : undefined" rel="noopener"
          rounded outlined severity="secondary" class="min-h-11 justify-start px-5 sm:justify-center"
          :icon="channel.icon" :label="channel.label"
          :pt="{ label: { dir: channel.dir, class: 'break-all' } }"
        />
      </div>
    </div>
  </section>
</template>
