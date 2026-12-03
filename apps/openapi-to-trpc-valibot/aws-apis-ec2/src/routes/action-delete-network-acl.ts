import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkAclRouter = t.router({
  getActionDeleteNetworkAcl: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NetworkAclId: v.string(),
        Action: v.literal('DeleteNetworkAcl'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAcl: t.procedure
    .input(v.object({ Action: v.literal('DeleteNetworkAcl'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
