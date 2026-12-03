import { initTRPC } from '@trpc/server'
import { labrpRouter } from './labrp'

const t = initTRPC.create()

export const appRouter = t.router({ labrp: labrpRouter })
