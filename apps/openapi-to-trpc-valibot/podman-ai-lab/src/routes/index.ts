import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, v1: v1Router })
