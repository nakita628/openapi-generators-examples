import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { apiRouter } from './api'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, api: apiRouter })
