import { initTRPC } from '@trpc/server'
import { connectorRouter } from './connector'

const t = initTRPC.create()

export const appRouter = t.router({ connector: connectorRouter })
