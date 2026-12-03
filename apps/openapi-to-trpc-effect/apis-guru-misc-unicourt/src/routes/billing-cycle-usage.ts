import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BillingCycleUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const billingCycleUsageRouter = t.router({
  getBillingCycleUsageBillingCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingCycle: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.makeFilter((input) => [...input].length === 22, {
              expected: 'a string of 22 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingCycleUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
