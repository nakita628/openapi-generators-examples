import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeprovisionIpamPoolCidrRouter = t.router({
  getActionDeprovisionIpamPoolCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        Cidr: z.string().exactOptional(),
        Action: z.literal('DeprovisionIpamPoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionIpamPoolCidr: t.procedure
    .input(
      z.object({ Action: z.literal('DeprovisionIpamPoolCidr'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
