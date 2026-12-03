import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceEventWindowTimeRangeRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateInstanceEventWindowRouter = t.router({
  getActionCreateInstanceEventWindow: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Name: v.optional(v.string()),
        TimeRange: v.optional(v.array(InstanceEventWindowTimeRangeRequestSchema)),
        CronExpression: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateInstanceEventWindow: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
