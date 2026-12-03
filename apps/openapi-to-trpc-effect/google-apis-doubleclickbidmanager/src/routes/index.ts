import { initTRPC } from '@trpc/server'
import { queriesRouter } from './queries'
import { queryRouter } from './query'

const t = initTRPC.create()

export const appRouter = t.router({ queries: queriesRouter, query: queryRouter })
