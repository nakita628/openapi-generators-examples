import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BillingCycleUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const billingCycleUsageRouter = t.router({
  getBillingCycleUsageBillingCycle: t.procedure
    .input(z.object({ billingCycle: z.iso.date().length(22) }))
    .output(BillingCycleUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
