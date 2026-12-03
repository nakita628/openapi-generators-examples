import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVpnConnectionOptionsRouter = t.router({
  getActionModifyVpnConnectionOptions: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        LocalIpv4NetworkCidr: z.string().exactOptional(),
        RemoteIpv4NetworkCidr: z.string().exactOptional(),
        LocalIpv6NetworkCidr: z.string().exactOptional(),
        RemoteIpv6NetworkCidr: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVpnConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnectionOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpnConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
