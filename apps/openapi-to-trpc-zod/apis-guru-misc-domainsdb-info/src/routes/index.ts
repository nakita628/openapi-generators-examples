import { initTRPC } from '@trpc/server'
import { domainsRouter } from './domains'
import { infoRouter } from './info'

const t = initTRPC.create()

export const appRouter = t.router({ domains: domainsRouter, info: infoRouter })
