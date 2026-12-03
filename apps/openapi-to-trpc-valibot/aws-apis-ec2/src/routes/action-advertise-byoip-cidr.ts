import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAdvertiseByoipCidrRouter = t.router({
  getActionAdvertiseByoipCidr: t.procedure
    .input(
      v.object({
        Cidr: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AdvertiseByoipCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAdvertiseByoipCidr: t.procedure
    .input(v.object({ Action: v.literal('AdvertiseByoipCidr'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
