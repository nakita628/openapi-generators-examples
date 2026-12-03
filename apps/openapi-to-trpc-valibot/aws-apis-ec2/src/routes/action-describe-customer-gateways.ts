import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCustomerGatewaysRouter = t.router({
  getActionDescribeCustomerGateways: t.procedure
    .input(
      v.object({
        CustomerGatewayId: v.optional(v.array(v.intersect([CustomerGatewayIdSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeCustomerGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCustomerGateways: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeCustomerGateways'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
