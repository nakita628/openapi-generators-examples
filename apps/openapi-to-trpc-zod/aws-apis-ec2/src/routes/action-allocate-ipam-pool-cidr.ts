import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateIpamPoolCidrRouter = t.router({
  getActionAllocateIpamPoolCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        Cidr: z.string().exactOptional(),
        NetmaskLength: z.int().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        PreviewNextCidr: z.boolean().exactOptional(),
        DisallowedCidr: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('AllocateIpamPoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateIpamPoolCidr: t.procedure
    .input(
      z.object({ Action: z.literal('AllocateIpamPoolCidr'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
