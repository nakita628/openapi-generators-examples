import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceEventWindowTimeRangeRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceEventWindowRouter = t.router({
  getActionModifyInstanceEventWindow: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Name: v.optional(v.string()),
        InstanceEventWindowId: v.string(),
        TimeRange: v.optional(v.array(InstanceEventWindowTimeRangeRequestSchema)),
        CronExpression: v.optional(v.string()),
        Action: v.literal('ModifyInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceEventWindow: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
