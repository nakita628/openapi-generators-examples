import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrafficMirrorSessionFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorSessionRouter = t.router({
  getActionModifyTrafficMirrorSession: t.procedure
    .input(
      z.object({
        TrafficMirrorSessionId: z.string(),
        TrafficMirrorTargetId: z.string().exactOptional(),
        TrafficMirrorFilterId: z.string().exactOptional(),
        PacketLength: z.int().exactOptional(),
        SessionNumber: z.int().exactOptional(),
        VirtualNetworkId: z.int().exactOptional(),
        Description: z.string().exactOptional(),
        RemoveField: z.array(TrafficMirrorSessionFieldSchema).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorSession: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
