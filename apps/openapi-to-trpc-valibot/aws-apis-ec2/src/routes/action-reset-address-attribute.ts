import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetAddressAttributeRouter = t.router({
  getActionResetAddressAttribute: t.procedure
    .input(
      v.object({
        AllocationId: v.string(),
        Attribute: v.literal('domain-name'),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ResetAddressAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetAddressAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ResetAddressAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
