import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateDefaultSubnetRouter = t.router({
  getActionCreateDefaultSubnet: t.procedure
    .input(
      v.object({
        AvailabilityZone: v.string(),
        DryRun: v.optional(v.boolean()),
        Ipv6Native: v.optional(v.boolean()),
        Action: v.literal('CreateDefaultSubnet'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultSubnet: t.procedure
    .input(v.object({ Action: v.literal('CreateDefaultSubnet'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
