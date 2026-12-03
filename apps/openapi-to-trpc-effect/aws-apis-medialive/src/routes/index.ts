import { initTRPC } from '@trpc/server'
import { prodRouter } from './prod'

const t = initTRPC.create()

export const appRouter = t.router({ prod: prodRouter })
