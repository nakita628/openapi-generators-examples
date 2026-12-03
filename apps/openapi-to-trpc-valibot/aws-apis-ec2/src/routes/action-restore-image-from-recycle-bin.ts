import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestoreImageFromRecycleBinRouter = t.router({
  getActionRestoreImageFromRecycleBin: t.procedure
    .input(
      v.object({
        ImageId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RestoreImageFromRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreImageFromRecycleBin: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreImageFromRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
