import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { portalVtexcommercestableComBrRouter } from './portal-vtexcommercestable-com-br'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  portalVtexcommercestableComBr: portalVtexcommercestableComBrRouter,
  root: rootRouter,
})
