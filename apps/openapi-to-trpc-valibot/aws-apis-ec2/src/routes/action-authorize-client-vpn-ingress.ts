import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAuthorizeClientVpnIngressRouter = t.router({
  getActionAuthorizeClientVpnIngress: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        TargetNetworkCidr: v.string(),
        AccessGroupId: v.optional(v.string()),
        AuthorizeAllGroups: v.optional(v.boolean()),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AuthorizeClientVpnIngress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeClientVpnIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('AuthorizeClientVpnIngress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
