import { initTRPC } from '@trpc/server'
import { publishRouter } from './publish'

const t = initTRPC.create()

export const appRouter = t.router({ publish: publishRouter })
