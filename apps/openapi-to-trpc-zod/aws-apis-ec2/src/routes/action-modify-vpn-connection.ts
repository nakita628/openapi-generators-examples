import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVpnConnectionRouter = t.router({
  getActionModifyVpnConnection: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        TransitGatewayId: z.string().exactOptional(),
        CustomerGatewayId: z.string().exactOptional(),
        VpnGatewayId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVpnConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnection: t.procedure
    .input(z.object({ Action: z.literal('ModifyVpnConnection'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
