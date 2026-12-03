import { initTRPC } from '@trpc/server'
import { faviconIcoRouter } from './favicon-ico'
import { pingRouter } from './ping'
import { v1Router } from './v1'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({
  faviconIco: faviconIcoRouter,
  ping: pingRouter,
  v1: v1Router,
  v2: v2Router,
})
