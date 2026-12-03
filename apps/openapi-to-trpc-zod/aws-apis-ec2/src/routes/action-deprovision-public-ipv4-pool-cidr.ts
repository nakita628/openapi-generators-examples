import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeprovisionPublicIpv4PoolCidrRouter = t.router({
  getActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PoolId: z.string(),
        Cidr: z.string(),
        Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionPublicIpv4PoolCidr: t.procedure
    .input(
      z.object({
        Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
