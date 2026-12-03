import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VpnGatewayIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpnGatewaysRouter = t.router({
  getActionDescribeVpnGateways: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        VpnGatewayId: v.optional(v.array(v.intersect([VpnGatewayIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVpnGateways'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpnGateways: t.procedure
    .input(v.object({ Action: v.literal('DescribeVpnGateways'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
