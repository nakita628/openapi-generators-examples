import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { appRouter } from './app'
import { appsRouter } from './apps'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, app: appRouter, apps: appsRouter })
