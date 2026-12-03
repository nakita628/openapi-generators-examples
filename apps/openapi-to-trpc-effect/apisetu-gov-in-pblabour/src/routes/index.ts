import { initTRPC } from '@trpc/server'
import { alsfcRouter } from './alsfc'
import { clcerRouter } from './clcer'
import { srcerRouter } from './srcer'

const t = initTRPC.create()

export const appRouter = t.router({ alsfc: alsfcRouter, clcer: clcerRouter, srcer: srcerRouter })
