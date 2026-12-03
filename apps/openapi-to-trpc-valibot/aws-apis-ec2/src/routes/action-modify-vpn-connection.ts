import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVpnConnectionRouter = t.router({
  getActionModifyVpnConnection: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        TransitGatewayId: v.optional(v.string()),
        CustomerGatewayId: v.optional(v.string()),
        VpnGatewayId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVpnConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnection: t.procedure
    .input(v.object({ Action: v.literal('ModifyVpnConnection'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
