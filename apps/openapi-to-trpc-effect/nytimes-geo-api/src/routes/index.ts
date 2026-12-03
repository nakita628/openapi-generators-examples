import { initTRPC } from '@trpc/server'
import { queryJsonRouter } from './query-json'

const t = initTRPC.create()

export const appRouter = t.router({ queryJson: queryJsonRouter })
