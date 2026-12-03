import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionProvisionPublicIpv4PoolCidrRouter = t.router({
  getActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        PoolId: z.string(),
        NetmaskLength: z.int(),
        Action: z.literal('ProvisionPublicIpv4PoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionPublicIpv4PoolCidr: t.procedure
    .input(
      z.object({
        Action: z.literal('ProvisionPublicIpv4PoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
