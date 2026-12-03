import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { oauth2Router } from './oauth2'
import { signupRouter } from './signup'
import { statisticsRouter } from './statistics'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  oauth2: oauth2Router,
  signup: signupRouter,
  statistics: statisticsRouter,
})
