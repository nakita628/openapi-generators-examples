import { initTRPC } from '@trpc/server'
import { resourcesJsonRouter } from './resources-json'
import { resourcesRouter } from './resources'

const t = initTRPC.create()

export const appRouter = t.router({
  resourcesJson: resourcesJsonRouter,
  resources: resourcesRouter,
})
