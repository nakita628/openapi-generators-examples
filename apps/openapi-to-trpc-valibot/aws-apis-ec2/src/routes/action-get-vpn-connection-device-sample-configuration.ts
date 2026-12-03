import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetVpnConnectionDeviceSampleConfigurationRouter = t.router({
  getActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        VpnConnectionDeviceTypeId: v.string(),
        InternetKeyExchangeVersion: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnConnectionDeviceSampleConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
