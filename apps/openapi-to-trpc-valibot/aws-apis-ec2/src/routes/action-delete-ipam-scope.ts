import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIpamScopeRouter = t.router({
  getActionDeleteIpamScope: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamScopeId: v.string(),
        Action: v.literal('DeleteIpamScope'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamScope: t.procedure
    .input(v.object({ Action: v.literal('DeleteIpamScope'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
