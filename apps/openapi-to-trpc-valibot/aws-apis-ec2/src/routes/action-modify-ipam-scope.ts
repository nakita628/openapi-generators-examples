import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyIpamScopeRouter = t.router({
  getActionModifyIpamScope: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamScopeId: v.string(),
        Description: v.optional(v.string()),
        Action: v.literal('ModifyIpamScope'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamScope: t.procedure
    .input(v.object({ Action: v.literal('ModifyIpamScope'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
