import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteIpamResourceDiscoveryRouter = t.router({
  getActionDeleteIpamResourceDiscovery: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamResourceDiscoveryId: z.string(),
        Action: z.literal('DeleteIpamResourceDiscovery'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamResourceDiscovery: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteIpamResourceDiscovery'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
