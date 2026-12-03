import { initTRPC } from '@trpc/server'
import { userExtensionsRouter } from './user-extensions'

const t = initTRPC.create()

export const appRouter = t.router({ userExtensions: userExtensionsRouter })
