import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSnapshotRouter = t.router({
  getActionCreateClusterSnapshot: t.procedure
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        ClusterIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('CreateClusterSnapshot'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
