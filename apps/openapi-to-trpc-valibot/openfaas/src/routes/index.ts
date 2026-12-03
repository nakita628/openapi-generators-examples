import { initTRPC } from '@trpc/server'
import { healthzRouter } from './healthz'
import { metricsRouter } from './metrics'
import { systemRouter } from './system'
import { asyncFunctionRouter } from './async-function'
import { functionRouter } from './function'

const t = initTRPC.create()

export const appRouter = t.router({
  healthz: healthzRouter,
  metrics: metricsRouter,
  system: systemRouter,
  asyncFunction: asyncFunctionRouter,
  function: functionRouter,
})
