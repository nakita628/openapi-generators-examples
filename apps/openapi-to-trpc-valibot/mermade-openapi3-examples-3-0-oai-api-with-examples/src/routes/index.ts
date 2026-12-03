import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({ root: rootRouter, v2: v2Router })
