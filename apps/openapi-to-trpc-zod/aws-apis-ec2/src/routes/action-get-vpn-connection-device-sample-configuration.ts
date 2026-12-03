import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetVpnConnectionDeviceSampleConfigurationRouter = t.router({
  getActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        VpnConnectionDeviceTypeId: z.string(),
        InternetKeyExchangeVersion: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
