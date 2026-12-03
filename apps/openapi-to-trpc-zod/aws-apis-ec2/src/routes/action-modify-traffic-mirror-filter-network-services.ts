import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrafficMirrorNetworkServiceSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterNetworkServicesRouter = t.router({
  getActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(
      z.object({
        TrafficMirrorFilterId: z.string(),
        AddNetworkService: z
          .array(z.intersection(TrafficMirrorNetworkServiceSchema, z.any()))
          .exactOptional(),
        RemoveNetworkService: z
          .array(z.intersection(TrafficMirrorNetworkServiceSchema, z.any()))
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyTrafficMirrorFilterNetworkServices'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyTrafficMirrorFilterNetworkServices'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
