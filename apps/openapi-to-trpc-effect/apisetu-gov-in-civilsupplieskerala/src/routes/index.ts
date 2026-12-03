import { initTRPC } from '@trpc/server'
import { ratcrRouter } from './ratcr'

const t = initTRPC.create()

export const appRouter = t.router({ ratcr: ratcrRouter })
