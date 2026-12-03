import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkDnsSupportRouter = t.router({
  getActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(255))),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        VpcIds: v.optional(v.array(v.intersect([VpcIdSchema, v.any()]))),
        Action: v.literal('DescribeVpcClassicLinkDnsSupport'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVpcClassicLinkDnsSupport'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
