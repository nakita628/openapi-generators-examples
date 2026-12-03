import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetEbsDefaultKmsKeyIdRouter = t.router({
  getActionResetEbsDefaultKmsKeyId: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ResetEbsDefaultKmsKeyId'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetEbsDefaultKmsKeyId: t.procedure
    .input(
      v.object({ Action: v.literal('ResetEbsDefaultKmsKeyId'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
