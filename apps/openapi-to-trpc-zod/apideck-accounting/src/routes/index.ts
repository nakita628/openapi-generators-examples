import { initTRPC } from '@trpc/server'
import { accountingRouter } from './accounting'

const t = initTRPC.create()

export const appRouter = t.router({ accounting: accountingRouter })
