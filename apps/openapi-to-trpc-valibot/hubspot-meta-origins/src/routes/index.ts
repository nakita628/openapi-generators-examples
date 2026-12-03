import { initTRPC } from '@trpc/server'
import { metaRouter } from './meta'

const t = initTRPC.create()

export const appRouter = t.router({ meta: metaRouter })
