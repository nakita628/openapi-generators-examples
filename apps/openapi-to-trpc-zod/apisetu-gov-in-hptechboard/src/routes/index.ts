import { initTRPC } from '@trpc/server'
import { dipcrRouter } from './dipcr'

const t = initTRPC.create()

export const appRouter = t.router({ dipcr: dipcrRouter })
