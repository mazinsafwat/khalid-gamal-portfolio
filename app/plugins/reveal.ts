import type { Directive } from 'vue'

// v-reveal="delayMs" — fade + rise once when the element enters the viewport.
// Progressive enhancement: the hidden state is only added here in JS, so
// content stays visible without JS, and reduced-motion users get no animation.
const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        el.classList.add('reveal-in')
        observer.disconnect()
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' })
    observer.observe(el)
    ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver = observer
  },
  unmounted(el) {
    ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver?.disconnect()
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
})
