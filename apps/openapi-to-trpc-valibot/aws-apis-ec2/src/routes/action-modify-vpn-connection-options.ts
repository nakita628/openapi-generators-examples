import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVpnConnectionOptionsRouter = t.router({
  getActionModifyVpnConnectionOptions: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        LocalIpv4NetworkCidr: v.optional(v.string()),
        RemoteIpv4NetworkCidr: v.optional(v.string()),
        LocalIpv6NetworkCidr: v.optional(v.string()),
        RemoteIpv6NetworkCidr: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVpnConnectionOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnectionOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpnConnectionOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
