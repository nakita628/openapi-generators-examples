import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetVpnConnectionDeviceTypesRouter = t.router({
  getActionGetVpnConnectionDeviceTypes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetVpnConnectionDeviceTypes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnConnectionDeviceTypes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetVpnConnectionDeviceTypes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
