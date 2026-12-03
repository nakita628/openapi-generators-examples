import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { pluginsRouter } from './plugins'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, plugins: pluginsRouter })
