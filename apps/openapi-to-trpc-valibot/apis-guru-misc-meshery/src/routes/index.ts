import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { providerRouter } from './provider'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, provider: providerRouter })
