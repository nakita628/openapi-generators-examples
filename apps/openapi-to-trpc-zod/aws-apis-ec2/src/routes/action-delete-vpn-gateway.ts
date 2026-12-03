import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVpnGatewayRouter = t.router({
  getActionDeleteVpnGateway: t.procedure
    .input(
      z.object({
        VpnGatewayId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteVpnGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnGateway: t.procedure
    .input(z.object({ Action: z.literal('DeleteVpnGateway'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
