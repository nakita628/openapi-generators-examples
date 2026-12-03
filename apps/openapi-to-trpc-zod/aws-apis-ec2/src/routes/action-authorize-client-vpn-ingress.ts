import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAuthorizeClientVpnIngressRouter = t.router({
  getActionAuthorizeClientVpnIngress: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        TargetNetworkCidr: z.string(),
        AccessGroupId: z.string().exactOptional(),
        AuthorizeAllGroups: z.boolean().exactOptional(),
        Description: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AuthorizeClientVpnIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeClientVpnIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeClientVpnIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
