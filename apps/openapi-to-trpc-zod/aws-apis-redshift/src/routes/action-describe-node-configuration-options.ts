import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NodeConfigurationOptionsFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNodeConfigurationOptionsRouter = t.router({
  getActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      z.object({
        ActionType: z.enum(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        Filter: z
          .array(z.intersection(NodeConfigurationOptionsFilterSchema, z.any()))
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
