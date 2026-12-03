import { initTRPC } from '@trpc/server'
import { latestRouter } from './latest'

const t = initTRPC.create()

export const appRouter = t.router({ latest: latestRouter })
