import { initTRPC } from '@trpc/server'
import { globalwinescoresRouter } from './globalwinescores'

const t = initTRPC.create()

export const appRouter = t.router({ globalwinescores: globalwinescoresRouter })
