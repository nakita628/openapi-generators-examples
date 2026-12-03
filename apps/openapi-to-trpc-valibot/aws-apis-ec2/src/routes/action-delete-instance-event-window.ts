import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteInstanceEventWindowRouter = t.router({
  getActionDeleteInstanceEventWindow: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ForceDelete: v.optional(v.boolean()),
        InstanceEventWindowId: v.string(),
        Action: v.literal('DeleteInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInstanceEventWindow: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
