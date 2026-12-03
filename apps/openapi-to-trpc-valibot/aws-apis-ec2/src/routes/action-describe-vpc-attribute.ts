import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeVpcAttributeRouter = t.router({
  getActionDescribeVpcAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.picklist([
          'enableDnsSupport',
          'enableDnsHostnames',
          'enableNetworkAddressUsageMetrics',
        ]),
        VpcId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVpcAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeVpcAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
