import { initTRPC } from '@trpc/server'
import { detectRouter } from './detect'
import { frontendRouter } from './frontend'
import { languagesRouter } from './languages'
import { suggestRouter } from './suggest'
import { translateRouter } from './translate'
import { translateFileRouter } from './translate-file'

const t = initTRPC.create()

export const appRouter = t.router({
  detect: detectRouter,
  frontend: frontendRouter,
  languages: languagesRouter,
  suggest: suggestRouter,
  translate: translateRouter,
  translateFile: translateFileRouter,
})
