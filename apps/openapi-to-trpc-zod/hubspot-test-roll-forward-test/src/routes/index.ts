import { initTRPC } from '@trpc/server'
import { publicRouter } from './public'

const t = initTRPC.create()

export const appRouter = t.router({ public: publicRouter })
