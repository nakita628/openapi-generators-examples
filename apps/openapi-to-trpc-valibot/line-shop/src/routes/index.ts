import { initTRPC } from '@trpc/server'
import { shopRouter } from './shop'

const t = initTRPC.create()

export const appRouter = t.router({ shop: shopRouter })
