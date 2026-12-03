import { initTRPC } from '@trpc/server'
import { pricingRouter } from './pricing'

const t = initTRPC.create()

export const appRouter = t.router({ pricing: pricingRouter })
