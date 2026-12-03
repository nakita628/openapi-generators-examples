import { initTRPC } from '@trpc/server'
import { taxRatesRouter } from './tax-rates'

const t = initTRPC.create()

export const appRouter = t.router({ taxRates: taxRatesRouter })
