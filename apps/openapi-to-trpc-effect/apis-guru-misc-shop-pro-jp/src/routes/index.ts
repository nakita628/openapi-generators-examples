import { initTRPC } from '@trpc/server'
import { appstoreRouter } from './appstore'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ appstore: appstoreRouter, v1: v1Router })
