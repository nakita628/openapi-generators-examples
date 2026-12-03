import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, NatGatewayIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNatGatewaysRouter = t.router({
  getActionDescribeNatGateways: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NatGatewayId: v.optional(v.array(v.intersect([NatGatewayIdSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNatGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNatGateways: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNatGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
