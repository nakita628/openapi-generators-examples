import { initTRPC } from '@trpc/server'
import { regressionRouter } from './regression'

const t = initTRPC.create()

export const appRouter = t.router({ regression: regressionRouter })
