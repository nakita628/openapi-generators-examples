import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionResetNetworkInterfaceAttributeRouter = t.router({
  getActionResetNetworkInterfaceAttribute: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string(),
        SourceDestCheck: z.string().exactOptional(),
        Action: z.literal('ResetNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetNetworkInterfaceAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('ResetNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
