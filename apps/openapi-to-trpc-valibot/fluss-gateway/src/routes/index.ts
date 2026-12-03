import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { readyRouter } from './ready'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ health: healthRouter, ready: readyRouter, v1: v1Router })
