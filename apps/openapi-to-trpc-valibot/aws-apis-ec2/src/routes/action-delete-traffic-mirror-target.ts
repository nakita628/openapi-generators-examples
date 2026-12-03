import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorTargetRouter = t.router({
  getActionDeleteTrafficMirrorTarget: t.procedure
    .input(
      v.object({
        TrafficMirrorTargetId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTrafficMirrorTarget'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorTarget: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTrafficMirrorTarget'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
