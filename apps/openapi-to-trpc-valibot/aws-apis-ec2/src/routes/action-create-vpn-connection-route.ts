import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateVpnConnectionRouteRouter = t.router({
  getActionCreateVpnConnectionRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.string(),
        VpnConnectionId: v.string(),
        Action: v.literal('CreateVpnConnectionRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnectionRoute: t.procedure
    .input(
      v.object({ Action: v.literal('CreateVpnConnectionRoute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
