import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { numberRouter } from './number'

const t = initTRPC.create()

export const appRouter = t.router({ account: accountRouter, number: numberRouter })
