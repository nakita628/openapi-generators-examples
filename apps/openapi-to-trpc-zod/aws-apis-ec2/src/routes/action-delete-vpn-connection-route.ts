import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouteRouter = t.router({
  getActionDeleteVpnConnectionRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string(),
        VpnConnectionId: z.string(),
        Action: z.literal('DeleteVpnConnectionRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnectionRoute: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteVpnConnectionRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
