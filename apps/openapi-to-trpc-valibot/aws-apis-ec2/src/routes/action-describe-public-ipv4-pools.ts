import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, Ipv4PoolEc2IdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePublicIpv4PoolsRouter = t.router({
  getActionDescribePublicIpv4Pools: t.procedure
    .input(
      v.object({
        PoolId: v.optional(v.array(v.intersect([Ipv4PoolEc2IdSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribePublicIpv4Pools'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePublicIpv4Pools: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribePublicIpv4Pools'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
