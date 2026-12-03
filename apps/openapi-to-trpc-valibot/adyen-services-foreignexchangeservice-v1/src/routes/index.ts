import { initTRPC } from '@trpc/server'
import { ratesRouter } from './rates'

const t = initTRPC.create()

export const appRouter = t.router({ rates: ratesRouter })
