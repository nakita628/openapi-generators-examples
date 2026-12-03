import { initTRPC } from '@trpc/server'
import { skcerRouter } from './skcer'

const t = initTRPC.create()

export const appRouter = t.router({ skcer: skcerRouter })
