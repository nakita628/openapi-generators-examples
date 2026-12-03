import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, Ipv4PoolEc2IdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePublicIpv4PoolsRouter = t.router({
  getActionDescribePublicIpv4Pools: t.procedure
    .input(
      z.object({
        PoolId: z.array(z.intersection(Ipv4PoolEc2IdSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(10).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribePublicIpv4Pools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePublicIpv4Pools: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribePublicIpv4Pools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
