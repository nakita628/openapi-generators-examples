import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeletePublicIpv4PoolRouter = t.router({
  getActionDeletePublicIpv4Pool: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PoolId: v.string(),
        Action: v.literal('DeletePublicIpv4Pool'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePublicIpv4Pool: t.procedure
    .input(
      v.object({ Action: v.literal('DeletePublicIpv4Pool'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
