import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestoreSnapshotFromRecycleBinRouter = t.router({
  getActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(
      v.object({
        SnapshotId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RestoreSnapshotFromRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreSnapshotFromRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
