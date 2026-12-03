import { initTRPC } from '@trpc/server'
import { pvcerRouter } from './pvcer'

const t = initTRPC.create()

export const appRouter = t.router({ pvcer: pvcerRouter })
