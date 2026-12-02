// Serves `virtual:thm-registry`: label → { no, box, html } for the <ThmRef> hover preview.
// The deck is re-read from disk on each load so dev edits are picked up.
import { defineVitePluginsSetup } from '@slidev/types'
import { load } from '@slidev/parser/fs'
import { buildRegistry } from './thm-registry'

const ID = 'virtual:thm-registry'
const RESOLVED = `\0${ID}`

export default defineVitePluginsSetup(options => [
  {
    name: 'ma3042:thm-registry',
    resolveId(id) {
      if (id === ID) return RESOLVED
    },
    async load(id) {
      if (id !== RESOLVED) return
      const data = await load(options.userRoot, options.entry, undefined, options.mode)
      return `export default ${JSON.stringify(buildRegistry(data.slides))}`
    },
    handleHotUpdate({ file, server }) {
      if (!file.endsWith('.md')) return
      const mod = server.moduleGraph.getModuleById(RESOLVED)
      if (mod) server.reloadModule(mod)
    },
  },
])
