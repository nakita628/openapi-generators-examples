import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkRouter = t.router({
  getActionDescribeVpcClassicLink: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        VpcId: v.optional(v.array(v.intersect([VpcIdSchema, v.any()]))),
        Action: v.literal('DescribeVpcClassicLink'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLink: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeVpcClassicLink'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
