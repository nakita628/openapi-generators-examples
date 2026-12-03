import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestoreSnapshotFromRecycleBinRouter = t.router({
  getActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(
      z.object({
        SnapshotId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RestoreSnapshotFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreSnapshotFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
