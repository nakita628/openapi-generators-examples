import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SnapshotIdSchema } from '../components'

const t = initTRPC.create()

export const ActionListSnapshotsInRecycleBinRouter = t.router({
  getActionListSnapshotsInRecycleBin: t.procedure
    .input(
      z.object({
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        SnapshotId: z.array(z.intersection(SnapshotIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ListSnapshotsInRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSnapshotsInRecycleBin: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListSnapshotsInRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
