import { initTRPC } from '@trpc/server'
import { clustersRouter } from './clusters'

const t = initTRPC.create()

export const appRouter = t.router({ clusters: clustersRouter })
