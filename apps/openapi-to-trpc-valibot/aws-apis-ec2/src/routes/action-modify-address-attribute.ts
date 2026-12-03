import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyAddressAttributeRouter = t.router({
  getActionModifyAddressAttribute: t.procedure
    .input(
      v.object({
        AllocationId: v.string(),
        DomainName: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyAddressAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAddressAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyAddressAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
