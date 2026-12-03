import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateClientVpnTargetNetworkRouter = t.router({
  getActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        AssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
