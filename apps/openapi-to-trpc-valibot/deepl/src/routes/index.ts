import { initTRPC } from '@trpc/server'
import { v2Router } from './v2'
import { v3Router } from './v3'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ v2: v2Router, v3: v3Router, v1: v1Router })
