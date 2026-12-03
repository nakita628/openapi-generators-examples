import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrafficMirrorNetworkServiceSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterNetworkServicesRouter = t.router({
  getActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(
      v.object({
        TrafficMirrorFilterId: v.string(),
        AddNetworkService: v.optional(
          v.array(v.intersect([TrafficMirrorNetworkServiceSchema, v.any()])),
        ),
        RemoveNetworkService: v.optional(
          v.array(v.intersect([TrafficMirrorNetworkServiceSchema, v.any()])),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyTrafficMirrorFilterNetworkServices'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyTrafficMirrorFilterNetworkServices'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
