import { initTRPC } from '@trpc/server'
import { delcsRouter } from './delcs'
import { malcsRouter } from './malcs'
import { palcsRouter } from './palcs'
import { relcsRouter } from './relcs'

const t = initTRPC.create()

export const appRouter = t.router({
  delcs: delcsRouter,
  malcs: malcsRouter,
  palcs: palcsRouter,
  relcs: relcsRouter,
})
