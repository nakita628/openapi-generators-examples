import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, Ipv6PoolEc2IdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpv6PoolsRouter = t.router({
  getActionDescribeIpv6Pools: t.procedure
    .input(
      z.object({
        PoolId: z.array(z.intersection(Ipv6PoolEc2IdSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeIpv6Pools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpv6Pools: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeIpv6Pools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
