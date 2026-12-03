import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NodeConfigurationOptionsFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNodeConfigurationOptionsRouter = t.router({
  getActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      v.object({
        ActionType: v.picklist(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        OwnerAccount: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Filter: v.optional(v.array(v.intersect([NodeConfigurationOptionsFilterSchema, v.any()]))),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('DescribeNodeConfigurationOptions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeNodeConfigurationOptions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
