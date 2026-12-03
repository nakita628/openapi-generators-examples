import { initTRPC, TRPCError } from '@trpc/server'
import { BillingCyclesResponseSchema } from '../components'

const t = initTRPC.create()

export const billingCyclesRouter = t.router({
  getBillingCycles: t.procedure.output(BillingCyclesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
