import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateClientVpnTargetNetworkRouter = t.router({
  getActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        SubnetId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
