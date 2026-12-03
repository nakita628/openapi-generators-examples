import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDetachVpnGatewayRouter = t.router({
  getActionDetachVpnGateway: t.procedure
    .input(
      v.object({
        VpcId: v.string(),
        VpnGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DetachVpnGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVpnGateway: t.procedure
    .input(v.object({ Action: v.literal('DetachVpnGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
