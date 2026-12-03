import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIpamRouter = t.router({
  getActionDeleteIpam: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamId: v.string(),
        Cascade: v.optional(v.boolean()),
        Action: v.literal('DeleteIpam'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpam: t.procedure
    .input(v.object({ Action: v.literal('DeleteIpam'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
