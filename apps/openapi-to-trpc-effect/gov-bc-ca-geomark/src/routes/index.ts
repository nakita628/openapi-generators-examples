import { initTRPC } from '@trpc/server'
import { geomarksRouter } from './geomarks'

const t = initTRPC.create()

export const appRouter = t.router({ geomarks: geomarksRouter })
