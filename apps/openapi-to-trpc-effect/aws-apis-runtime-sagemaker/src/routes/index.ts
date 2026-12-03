import { initTRPC } from '@trpc/server'
import { endpointsRouter } from './endpoints'

const t = initTRPC.create()

export const appRouter = t.router({ endpoints: endpointsRouter })
