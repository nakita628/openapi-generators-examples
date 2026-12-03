import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'

const t = initTRPC.create()

export const appRouter = t.router({ admin: adminRouter })
