import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EgressOnlyInternetGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEgressOnlyInternetGatewaysRouter = t.router({
  getActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        EgressOnlyInternetGatewayId: v.optional(
          v.array(v.intersect([EgressOnlyInternetGatewayIdSchema, v.any()])),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(255))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribeEgressOnlyInternetGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEgressOnlyInternetGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
