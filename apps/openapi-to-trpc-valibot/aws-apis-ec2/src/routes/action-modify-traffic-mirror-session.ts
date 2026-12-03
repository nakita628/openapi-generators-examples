import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrafficMirrorSessionFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorSessionRouter = t.router({
  getActionModifyTrafficMirrorSession: t.procedure
    .input(
      v.object({
        TrafficMirrorSessionId: v.string(),
        TrafficMirrorTargetId: v.optional(v.string()),
        TrafficMirrorFilterId: v.optional(v.string()),
        PacketLength: v.optional(v.pipe(v.number(), v.integer())),
        SessionNumber: v.optional(v.pipe(v.number(), v.integer())),
        VirtualNetworkId: v.optional(v.pipe(v.number(), v.integer())),
        Description: v.optional(v.string()),
        RemoveField: v.optional(v.array(TrafficMirrorSessionFieldSchema)),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorSession: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
