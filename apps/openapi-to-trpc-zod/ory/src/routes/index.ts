import { initTRPC } from '@trpc/server'
import { wellKnownRouter } from './well-known'
import { adminRouter } from './admin'
import { healthRouter } from './health'
import { schemasRouter } from './schemas'
import { selfServiceRouter } from './self-service'
import { sessionsRouter } from './sessions'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  wellKnown: wellKnownRouter,
  admin: adminRouter,
  health: healthRouter,
  schemas: schemasRouter,
  selfService: selfServiceRouter,
  sessions: sessionsRouter,
  version: versionRouter,
})
