import { initTRPC } from '@trpc/server'
import { merchantsRouter } from './merchants'

const t = initTRPC.create()

export const appRouter = t.router({ merchants: merchantsRouter })
