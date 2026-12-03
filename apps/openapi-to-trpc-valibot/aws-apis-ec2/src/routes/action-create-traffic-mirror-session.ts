import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorSessionRouter = t.router({
  getActionCreateTrafficMirrorSession: t.procedure
    .input(
      v.object({
        NetworkInterfaceId: v.string(),
        TrafficMirrorTargetId: v.string(),
        TrafficMirrorFilterId: v.string(),
        PacketLength: v.optional(v.pipe(v.number(), v.integer())),
        SessionNumber: v.pipe(v.number(), v.integer()),
        VirtualNetworkId: v.optional(v.pipe(v.number(), v.integer())),
        Description: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorSession: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
