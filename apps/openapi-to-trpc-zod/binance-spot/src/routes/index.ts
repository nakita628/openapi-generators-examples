import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { sapiRouter } from './sapi'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, sapi: sapiRouter })
