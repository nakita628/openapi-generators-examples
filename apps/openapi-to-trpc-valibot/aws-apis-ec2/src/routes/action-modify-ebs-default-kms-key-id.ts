import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyEbsDefaultKmsKeyIdRouter = t.router({
  getActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(
      v.object({
        KmsKeyId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyEbsDefaultKmsKeyId'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyEbsDefaultKmsKeyId'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
