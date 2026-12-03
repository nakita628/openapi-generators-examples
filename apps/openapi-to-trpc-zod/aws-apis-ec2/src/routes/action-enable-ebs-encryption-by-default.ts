import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableEbsEncryptionByDefaultRouter = t.router({
  getActionEnableEbsEncryptionByDefault: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('EnableEbsEncryptionByDefault'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableEbsEncryptionByDefault: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableEbsEncryptionByDefault'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
