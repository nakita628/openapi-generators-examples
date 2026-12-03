import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorFilterRuleRouter = t.router({
  getActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        TrafficMirrorFilterRuleId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
