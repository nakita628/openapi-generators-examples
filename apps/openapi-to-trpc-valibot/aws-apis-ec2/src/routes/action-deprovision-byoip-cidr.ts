import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeprovisionByoipCidrRouter = t.router({
  getActionDeprovisionByoipCidr: t.procedure
    .input(
      v.object({
        Cidr: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeprovisionByoipCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeprovisionByoipCidr: t.procedure
    .input(
      v.object({ Action: v.literal('DeprovisionByoipCidr'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
