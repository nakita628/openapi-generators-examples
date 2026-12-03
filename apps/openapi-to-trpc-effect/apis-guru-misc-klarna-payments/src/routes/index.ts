import { initTRPC } from '@trpc/server'
import { paymentsRouter } from './payments'

const t = initTRPC.create()

export const appRouter = t.router({ payments: paymentsRouter })
