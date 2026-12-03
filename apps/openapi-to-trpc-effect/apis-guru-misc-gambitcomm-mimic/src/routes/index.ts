import { initTRPC } from '@trpc/server'
import { mimicRouter } from './mimic'

const t = initTRPC.create()

export const appRouter = t.router({ mimic: mimicRouter })
