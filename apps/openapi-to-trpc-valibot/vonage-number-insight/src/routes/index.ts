import { initTRPC } from '@trpc/server'
import { advancedRouter } from './advanced'
import { basicRouter } from './basic'
import { standardRouter } from './standard'

const t = initTRPC.create()

export const appRouter = t.router({
  advanced: advancedRouter,
  basic: basicRouter,
  standard: standardRouter,
})
