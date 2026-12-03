import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { healthRouter } from './health'
import { internalRouter } from './internal'
import { tunnelauthRouter } from './tunnelauth'
import { warmupRouter } from './warmup'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  health: healthRouter,
  internal: internalRouter,
  tunnelauth: tunnelauthRouter,
  warmup: warmupRouter,
})
