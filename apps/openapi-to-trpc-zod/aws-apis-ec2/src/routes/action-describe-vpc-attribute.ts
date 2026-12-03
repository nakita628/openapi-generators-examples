import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeVpcAttributeRouter = t.router({
  getActionDescribeVpcAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum([
          'enableDnsSupport',
          'enableDnsHostnames',
          'enableNetworkAddressUsageMetrics',
        ]),
        VpcId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVpcAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeVpcAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
