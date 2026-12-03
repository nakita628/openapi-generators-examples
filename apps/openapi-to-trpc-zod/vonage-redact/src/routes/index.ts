import { initTRPC } from '@trpc/server'
import { transactionRouter } from './transaction'

const t = initTRPC.create()

export const appRouter = t.router({ transaction: transactionRouter })
