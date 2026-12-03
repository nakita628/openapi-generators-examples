import { initTRPC } from '@trpc/server'
import { proxyRouter } from './proxy'

const t = initTRPC.create()

export const appRouter = t.router({ proxy: proxyRouter })
