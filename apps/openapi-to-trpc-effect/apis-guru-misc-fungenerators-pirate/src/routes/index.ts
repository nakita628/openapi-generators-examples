import { initTRPC } from '@trpc/server'
import { pirateRouter } from './pirate'

const t = initTRPC.create()

export const appRouter = t.router({ pirate: pirateRouter })
