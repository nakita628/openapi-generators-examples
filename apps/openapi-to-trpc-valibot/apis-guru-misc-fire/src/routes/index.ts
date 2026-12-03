import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v3Router } from './v3'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, v3: v3Router })
