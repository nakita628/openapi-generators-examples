import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateDefaultSubnetRouter = t.router({
  getActionCreateDefaultSubnet: t.procedure
    .input(
      z.object({
        AvailabilityZone: z.string(),
        DryRun: z.boolean().exactOptional(),
        Ipv6Native: z.boolean().exactOptional(),
        Action: z.literal('CreateDefaultSubnet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultSubnet: t.procedure
    .input(z.object({ Action: z.literal('CreateDefaultSubnet'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
