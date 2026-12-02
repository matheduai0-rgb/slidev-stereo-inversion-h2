import { ref } from 'vue'

/** Slide a <ThmRef> jump started from (null when there is nothing to return to). */
export const thmReturnTo = ref<number | null>(null)
/** Slide the jump landed on; moving anywhere else clears the return chip. */
export const thmLandedOn = ref<number | null>(null)
