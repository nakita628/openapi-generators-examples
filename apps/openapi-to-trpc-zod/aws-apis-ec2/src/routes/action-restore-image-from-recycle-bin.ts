import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestoreImageFromRecycleBinRouter = t.router({
  getActionRestoreImageFromRecycleBin: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RestoreImageFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreImageFromRecycleBin: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreImageFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
