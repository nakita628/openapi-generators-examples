import { initTRPC } from '@trpc/server'
import { moduleRouter } from './module'

const t = initTRPC.create()

export const appRouter = t.router({ module: moduleRouter })
