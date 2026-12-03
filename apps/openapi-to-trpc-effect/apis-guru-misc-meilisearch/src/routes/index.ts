import { initTRPC } from '@trpc/server'
import { dumpsRouter } from './dumps'
import { healthRouter } from './health'
import { indexesRouter } from './indexes'
import { keysRouter } from './keys'
import { statsRouter } from './stats'
import { tasksRouter } from './tasks'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  dumps: dumpsRouter,
  health: healthRouter,
  indexes: indexesRouter,
  keys: keysRouter,
  stats: statsRouter,
  tasks: tasksRouter,
  version: versionRouter,
})
