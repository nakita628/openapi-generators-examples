import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { healthRouter } from './health'
import { linesRouter } from './lines'
import { newRouter } from './new'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  health: healthRouter,
  lines: linesRouter,
  new: newRouter,
})
