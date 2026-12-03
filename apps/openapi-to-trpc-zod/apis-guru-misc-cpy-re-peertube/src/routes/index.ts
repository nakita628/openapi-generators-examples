import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { feedsRouter } from './feeds'
import { staticRouter } from './static'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, feeds: feedsRouter, static: staticRouter })
