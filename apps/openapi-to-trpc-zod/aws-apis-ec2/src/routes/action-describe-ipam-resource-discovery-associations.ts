import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpamResourceDiscoveryAssociationsRouter = t.router({
  getActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamResourceDiscoveryAssociationId: z
          .array(z.intersection(StringSchema, z.any()))
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeIpamResourceDiscoveryAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeIpamResourceDiscoveryAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
