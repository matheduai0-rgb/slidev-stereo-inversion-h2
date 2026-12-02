<script setup lang="ts">
// Citation link to a numbered result (inserted by setup/transformers.ts).
// Hover / focus → small window with the statement (from virtual:thm-registry).
// Click → jump to the stating slide; global-top.vue then offers "Kembali".
import { computed, onBeforeUnmount, ref } from 'vue'
import { useNav } from '@slidev/client'
import registry from 'virtual:thm-registry'
import { thmLandedOn, thmReturnTo } from './lib/thm-nav'

const props = defineProps<{ r: string }>()
const { go, currentPage, isPrintMode } = useNav()

const entry = computed(() => (registry as Record<string, { no: number, box: string, html: string }>)[props.r])
const anchor = ref<HTMLElement | null>(null)
const open = ref(false)
const pos = ref({ left: 0, top: 0, maxH: 300, above: false })
let timer: ReturnType<typeof setTimeout> | undefined

const W = 460
function place() {
  const a = anchor.value?.getBoundingClientRect()
  if (!a) return
  const vw = window.innerWidth
  const vh = window.innerHeight
  const width = Math.min(W, vw - 16)
  const left = Math.max(8, Math.min(a.left + a.width / 2 - width / 2, vw - width - 8))
  const below = vh - a.bottom - 12
  const above = a.top - 12
  const useAbove = below < 220 && above > below
  pos.value = {
    left,
    top: useAbove ? a.top - 6 : a.bottom + 6,
    maxH: Math.max(140, Math.min(vh * 0.6, useAbove ? above : below)),
    above: useAbove,
  }
}

function show(delay = 150) {
  if (!entry.value || isPrintMode.value) return
  clearTimeout(timer)
  timer = setTimeout(() => {
    place()
    open.value = true
  }, delay)
}
function hide(delay = 140) {
  clearTimeout(timer)
  timer = setTimeout(() => (open.value = false), delay)
}
function jump() {
  if (!entry.value) return
  clearTimeout(timer)
  open.value = false
  thmReturnTo.value = currentPage.value
  thmLandedOn.value = entry.value.no
  go(entry.value.no)
}
function onClick(e: MouseEvent | PointerEvent) {
  // On touch, the first tap only opens the preview; its footer button jumps.
  if ((e as PointerEvent).pointerType === 'touch' && !open.value) {
    show(0)
    return
  }
  jump()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
  else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    jump()
  }
}
onBeforeUnmount(() => clearTimeout(timer))

const kind = computed(() => props.r.split(' ')[0])
</script>

<template>
  <span v-if="!entry || isPrintMode" class="thm-ref thm-ref--plain"><slot /></span>
  <span
    v-else
    ref="anchor"
    class="thm-ref"
    role="link"
    tabindex="0"
    :aria-label="`${r} — slide ${entry.no}`"
    @mouseenter="show()"
    @mouseleave="hide()"
    @focus="show(0)"
    @blur="hide()"
    @click.stop.prevent="onClick"
    @keydown.stop="onKey"
  ><slot /></span>
  <Teleport v-if="entry && !isPrintMode" to="body">
    <div
      v-if="open"
      class="thm-pop"
      :class="{ 'thm-pop--above': pos.above }"
      role="dialog"
      :aria-label="r"
      :style="{ left: `${pos.left}px`, top: `${pos.top}px`, width: `min(${W}px, calc(100vw - 16px))` }"
      @mouseenter="show(0)"
      @mouseleave="hide()"
      @keydown.esc.stop="open = false"
      @click.stop
    >
      <div class="thm-pop__head">
        <span class="thm-pop__kind" :data-kind="kind">{{ r }}</span>
        <span class="thm-pop__no">slide {{ entry.no }}</span>
      </div>
      <div class="thm-pop__body" :style="{ maxHeight: `${pos.maxH - 64}px` }">
        <div :class="entry.box || 'thm-box'" v-html="entry.html" />
      </div>
      <button class="thm-pop__go" @click.stop="jump">Buka slide {{ entry.no }} →</button>
    </div>
  </Teleport>
</template>
