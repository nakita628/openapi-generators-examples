import { initTRPC } from '@trpc/server'
import { balanceRouter } from './balance'
import { sendRouter } from './send'
import { sendbatchRouter } from './sendbatch'

const t = initTRPC.create()

export const appRouter = t.router({
  balance: balanceRouter,
  send: sendRouter,
  sendbatch: sendbatchRouter,
})
