import { initTRPC } from '@trpc/server'
import { sitesRouter } from './sites'

const t = initTRPC.create()

export const appRouter = t.router({ sites: sitesRouter })
