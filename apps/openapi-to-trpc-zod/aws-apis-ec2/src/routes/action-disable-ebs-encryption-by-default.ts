import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableEbsEncryptionByDefaultRouter = t.router({
  getActionDisableEbsEncryptionByDefault: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableEbsEncryptionByDefault'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableEbsEncryptionByDefault: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableEbsEncryptionByDefault'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
