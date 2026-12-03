import { initTRPC } from '@trpc/server'
import { queryRouter } from './query'

const t = initTRPC.create()

export const appRouter = t.router({ query: queryRouter })
