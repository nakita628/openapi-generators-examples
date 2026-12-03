import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyEbsDefaultKmsKeyIdRouter = t.router({
  getActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(
      z.object({
        KmsKeyId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyEbsDefaultKmsKeyId'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEbsDefaultKmsKeyId: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyEbsDefaultKmsKeyId'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
