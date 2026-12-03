import { initTRPC } from '@trpc/server'
import { balanceRouter } from './balance'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({ balance: balanceRouter, root: rootRouter })
