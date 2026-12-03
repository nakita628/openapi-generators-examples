import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateClientVpnTargetNetworkRouter = t.router({
  getActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        SubnetId: v.string(),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
