import { initTRPC } from '@trpc/server'
import { mapRouter } from './map'

const t = initTRPC.create()

export const appRouter = t.router({ map: mapRouter })
