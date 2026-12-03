import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotsRouter = t.router({
  getActionDescribeDBSnapshots: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string().exactOptional(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        SnapshotType: z.string().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        IncludeShared: z.boolean().exactOptional(),
        IncludePublic: z.boolean().exactOptional(),
        DbiResourceId: z.string().exactOptional(),
        Action: z.literal('DescribeDBSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshots: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
