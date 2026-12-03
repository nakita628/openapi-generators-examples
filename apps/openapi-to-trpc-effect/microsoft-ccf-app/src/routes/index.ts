import { initTRPC } from '@trpc/server'
import { appRouter } from './app'

const t = initTRPC.create()

export const appRouter = t.router({ app: appRouter })
