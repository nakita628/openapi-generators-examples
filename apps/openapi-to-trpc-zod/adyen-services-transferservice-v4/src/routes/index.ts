import { initTRPC } from '@trpc/server'
import { grantsRouter } from './grants'
import { transactionsRouter } from './transactions'
import { transfersRouter } from './transfers'
import { cashoutsRouter } from './cashouts'

const t = initTRPC.create()

export const appRouter = t.router({
  grants: grantsRouter,
  transactions: transactionsRouter,
  transfers: transfersRouter,
  cashouts: cashoutsRouter,
})
