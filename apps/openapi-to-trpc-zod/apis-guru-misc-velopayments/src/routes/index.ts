import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v2Router } from './v2'
import { v3Router } from './v3'
import { v4Router } from './v4'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, v2: v2Router, v3: v3Router, v4: v4Router })
