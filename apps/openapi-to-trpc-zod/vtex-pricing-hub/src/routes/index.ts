import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { configRouter } from './config'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, config: configRouter })
