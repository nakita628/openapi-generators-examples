import { initTRPC } from '@trpc/server'
import { classifierRouter } from './classifier'

const t = initTRPC.create()

export const appRouter = t.router({ classifier: classifierRouter })
