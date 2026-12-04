import { initTRPC } from '@trpc/server'
import { wellKnownRouter } from './well-known'
import { decisionsRouter } from './decisions'
import { healthRouter } from './health'
import { rulesRouter } from './rules'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  wellKnown: wellKnownRouter,
  decisions: decisionsRouter,
  health: healthRouter,
  rules: rulesRouter,
  version: versionRouter,
})
