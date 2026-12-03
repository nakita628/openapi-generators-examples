import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetEbsDefaultKmsKeyIdRouter = t.router({
  getActionGetEbsDefaultKmsKeyId: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetEbsDefaultKmsKeyId'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetEbsDefaultKmsKeyId: t.procedure
    .input(
      z.object({ Action: z.literal('GetEbsDefaultKmsKeyId'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
