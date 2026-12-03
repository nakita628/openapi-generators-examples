import { initTRPC } from '@trpc/server'
import { toolresultsRouter } from './toolresults'

const t = initTRPC.create()

export const appRouter = t.router({ toolresults: toolresultsRouter })
