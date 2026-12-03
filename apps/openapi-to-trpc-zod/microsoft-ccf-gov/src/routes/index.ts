import { initTRPC } from '@trpc/server'
import { govRouter } from './gov'

const t = initTRPC.create()

export const appRouter = t.router({ gov: govRouter })
