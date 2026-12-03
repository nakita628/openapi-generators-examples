import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { accountsRouter } from './accounts'

const t = initTRPC.create()

export const appRouter = t.router({ account: accountRouter, accounts: accountsRouter })
