import { initTRPC } from '@trpc/server'
import { staticRouter } from './static'
import { downloadRouter } from './download'
import { feedsRouter } from './feeds'
import { apiRouter } from './api'

const t = initTRPC.create()

export const appRouter = t.router({
  static: staticRouter,
  download: downloadRouter,
  feeds: feedsRouter,
  api: apiRouter,
})
