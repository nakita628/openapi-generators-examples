import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVpnGatewayRouter = t.router({
  getActionDeleteVpnGateway: t.procedure
    .input(
      v.object({
        VpnGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVpnGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnGateway: t.procedure
    .input(v.object({ Action: v.literal('DeleteVpnGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
