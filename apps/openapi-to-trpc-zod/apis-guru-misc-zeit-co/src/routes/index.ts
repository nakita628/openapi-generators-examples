import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v4Router } from './v4'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, v4: v4Router })
