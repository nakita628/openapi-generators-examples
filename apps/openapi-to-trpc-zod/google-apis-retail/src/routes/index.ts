import { initTRPC } from '@trpc/server'
import { v2alphaRouter } from './v2alpha'

const t = initTRPC.create()

export const appRouter = t.router({ v2alpha: v2alphaRouter })
