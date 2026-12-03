import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SnapshotSortingEntitySchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClusterSnapshotsRouter = t.router({
  getActionDescribeClusterSnapshots: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotType: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        TagKeys: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        TagValues: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ClusterExists: z.boolean().exactOptional(),
        SortingEntities: z
          .array(z.intersection(SnapshotSortingEntitySchema, z.any()))
          .exactOptional(),
        Action: z.literal('DescribeClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClusterSnapshots: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
