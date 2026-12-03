import { initTRPC } from '@trpc/server'
import { analyticsRouter } from './analytics'

const t = initTRPC.create()

export const appRouter = t.router({ analytics: analyticsRouter })
