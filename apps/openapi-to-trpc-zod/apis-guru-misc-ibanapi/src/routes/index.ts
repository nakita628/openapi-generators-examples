import { initTRPC } from '@trpc/server'
import { balanceRouter } from './balance'
import { validateRouter } from './validate'
import { validateBasicRouter } from './validate-basic'

const t = initTRPC.create()

export const appRouter = t.router({
  balance: balanceRouter,
  validate: validateRouter,
  validateBasic: validateBasicRouter,
})
