import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { locateRouter } from './locate'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  health: healthRouter,
  locate: locateRouter,
  version: versionRouter,
})
