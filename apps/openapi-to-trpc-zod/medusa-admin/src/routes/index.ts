import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { authRouter } from './auth'

const t = initTRPC.create()

export const appRouter = t.router({ admin: adminRouter, auth: authRouter })
