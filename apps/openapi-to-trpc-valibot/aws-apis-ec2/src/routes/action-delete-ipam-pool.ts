import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIpamPoolRouter = t.router({
  getActionDeleteIpamPool: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Action: v.literal('DeleteIpamPool'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamPool: t.procedure
    .input(v.object({ Action: v.literal('DeleteIpamPool'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
