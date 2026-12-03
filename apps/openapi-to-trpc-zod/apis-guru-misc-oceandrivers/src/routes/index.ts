import { initTRPC } from '@trpc/server'
import { v10Router } from './v10'

const t = initTRPC.create()

export const appRouter = t.router({ v10: v10Router })
