import { initTRPC } from '@trpc/server'
import { v1b3Router } from './v1b3'

const t = initTRPC.create()

export const appRouter = t.router({ v1b3: v1b3Router })
