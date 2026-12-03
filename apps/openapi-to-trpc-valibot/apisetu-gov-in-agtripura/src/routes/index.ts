import { initTRPC } from '@trpc/server'
import { pecerRouter } from './pecer'
import { prfndRouter } from './prfnd'

const t = initTRPC.create()

export const appRouter = t.router({ pecer: pecerRouter, prfnd: prfndRouter })
