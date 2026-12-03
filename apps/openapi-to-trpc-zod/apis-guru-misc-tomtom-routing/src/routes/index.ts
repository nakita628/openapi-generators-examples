import { initTRPC } from '@trpc/server'
import { routingRouter } from './routing'

const t = initTRPC.create()

export const appRouter = t.router({ routing: routingRouter })
