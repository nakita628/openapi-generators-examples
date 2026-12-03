import { initTRPC } from '@trpc/server'
import { v3Router } from './v3'

const t = initTRPC.create()

export const appRouter = t.router({ v3: v3Router })
