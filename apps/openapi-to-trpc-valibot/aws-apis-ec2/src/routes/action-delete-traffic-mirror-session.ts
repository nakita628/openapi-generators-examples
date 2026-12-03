import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorSessionRouter = t.router({
  getActionDeleteTrafficMirrorSession: t.procedure
    .input(
      v.object({
        TrafficMirrorSessionId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorSession: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
