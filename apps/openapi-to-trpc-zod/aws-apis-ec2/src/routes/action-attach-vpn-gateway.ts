import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAttachVpnGatewayRouter = t.router({
  getActionAttachVpnGateway: t.procedure
    .input(
      z.object({
        VpcId: z.string(),
        VpnGatewayId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AttachVpnGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVpnGateway: t.procedure
    .input(z.object({ Action: z.literal('AttachVpnGateway'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
