import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { checkoutRouter } from './checkout'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, checkout: checkoutRouter })
