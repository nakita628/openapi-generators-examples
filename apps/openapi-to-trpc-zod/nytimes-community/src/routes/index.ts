import { initTRPC } from '@trpc/server'
import { userContentRouter } from './user-content'

const t = initTRPC.create()

export const appRouter = t.router({ userContent: userContentRouter })
