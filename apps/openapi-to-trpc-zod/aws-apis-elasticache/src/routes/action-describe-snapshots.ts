import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        CacheClusterId: z.string().exactOptional(),
        SnapshotName: z.string().exactOptional(),
        SnapshotSource: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        ShowNodeGroupConfig: z.boolean().exactOptional(),
        Action: z.literal('DescribeSnapshots'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSnapshots'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
