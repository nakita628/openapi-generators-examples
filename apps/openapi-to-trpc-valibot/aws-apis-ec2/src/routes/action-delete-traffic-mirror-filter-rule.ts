import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorFilterRuleRouter = t.router({
  getActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        TrafficMirrorFilterRuleId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
