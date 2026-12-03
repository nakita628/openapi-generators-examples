import { initTRPC } from '@trpc/server'
import { nhRouter } from './nh'
import { villagersRouter } from './villagers'

const t = initTRPC.create()

export const appRouter = t.router({ nh: nhRouter, villagers: villagersRouter })
