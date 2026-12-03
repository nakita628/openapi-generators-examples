import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { readyRouter } from './ready'
import { healthzRouter } from './healthz'
import { metricsRouter } from './metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  ready: readyRouter,
  healthz: healthzRouter,
  metrics: metricsRouter,
})
