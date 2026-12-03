import { initTRPC } from '@trpc/server'
import { v05Router } from './v05'

const t = initTRPC.create()

export const appRouter = t.router({ v05: v05Router })
