import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessGroupRouter = t.router({
  getActionDeleteVerifiedAccessGroup: t.procedure
    .input(
      v.object({
        VerifiedAccessGroupId: v.string(),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVerifiedAccessGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVerifiedAccessGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
