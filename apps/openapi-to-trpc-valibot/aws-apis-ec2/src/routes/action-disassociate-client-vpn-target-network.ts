import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateClientVpnTargetNetworkRouter = t.router({
  getActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        AssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisassociateClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
