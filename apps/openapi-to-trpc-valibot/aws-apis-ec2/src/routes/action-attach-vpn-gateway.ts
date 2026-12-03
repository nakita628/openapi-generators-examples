import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAttachVpnGatewayRouter = t.router({
  getActionAttachVpnGateway: t.procedure
    .input(
      v.object({
        VpcId: v.string(),
        VpnGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AttachVpnGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVpnGateway: t.procedure
    .input(v.object({ Action: v.literal('AttachVpnGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
