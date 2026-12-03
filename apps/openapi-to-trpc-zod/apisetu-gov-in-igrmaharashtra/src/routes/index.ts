import { initTRPC } from '@trpc/server'
import { llcerRouter } from './llcer'

const t = initTRPC.create()

export const appRouter = t.router({ llcer: llcerRouter })
