import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateVpnConnectionRouteRouter = t.router({
  getActionCreateVpnConnectionRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string(),
        VpnConnectionId: z.string(),
        Action: z.literal('CreateVpnConnectionRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnectionRoute: t.procedure
    .input(
      z.object({ Action: z.literal('CreateVpnConnectionRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
