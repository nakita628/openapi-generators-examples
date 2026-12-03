import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetVpnConnectionDeviceTypesRouter = t.router({
  getActionGetVpnConnectionDeviceTypes: t.procedure
    .input(
      z.object({
        MaxResults: z.int().min(200).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetVpnConnectionDeviceTypes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnConnectionDeviceTypes: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetVpnConnectionDeviceTypes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
