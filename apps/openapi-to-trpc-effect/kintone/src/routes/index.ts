import { initTRPC } from '@trpc/server'
import { kRouter } from './k'

const t = initTRPC.create()

export const appRouter = t.router({ k: kRouter })
