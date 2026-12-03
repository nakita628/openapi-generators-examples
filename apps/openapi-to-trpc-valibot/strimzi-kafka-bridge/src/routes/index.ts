import { initTRPC } from '@trpc/server'
import { consumersRouter } from './consumers'
import { topicsRouter } from './topics'
import { adminRouter } from './admin'
import { healthyRouter } from './healthy'
import { readyRouter } from './ready'
import { openapiRouter } from './openapi'
import { metricsRouter } from './metrics'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  consumers: consumersRouter,
  topics: topicsRouter,
  admin: adminRouter,
  healthy: healthyRouter,
  ready: readyRouter,
  openapi: openapiRouter,
  metrics: metricsRouter,
  root: rootRouter,
})
