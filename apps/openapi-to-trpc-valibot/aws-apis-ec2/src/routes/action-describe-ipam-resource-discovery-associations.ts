import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpamResourceDiscoveryAssociationsRouter = t.router({
  getActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamResourceDiscoveryAssociationId: v.optional(
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribeIpamResourceDiscoveryAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeIpamResourceDiscoveryAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
