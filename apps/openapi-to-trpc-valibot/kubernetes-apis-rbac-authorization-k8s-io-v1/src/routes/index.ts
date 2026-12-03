import { initTRPC } from '@trpc/server'
import { apisRouter } from './apis'

const t = initTRPC.create()

export const appRouter = t.router({ apis: apisRouter })
