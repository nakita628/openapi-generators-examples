import { initTRPC } from '@trpc/server'
import { integratorsRouter } from './integrators'

const t = initTRPC.create()

export const appRouter = t.router({ integrators: integratorsRouter })
