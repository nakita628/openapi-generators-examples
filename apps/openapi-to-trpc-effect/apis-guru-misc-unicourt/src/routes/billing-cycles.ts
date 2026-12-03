import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BillingCyclesResponseSchema } from '../components'

const t = initTRPC.create()

export const billingCyclesRouter = t.router({
  getBillingCycles: t.procedure
    .output(Schema.toStandardSchemaV1(BillingCyclesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
