import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorSessionRouter = t.router({
  getActionCreateTrafficMirrorSession: t.procedure
    .input(
      z.object({
        NetworkInterfaceId: z.string(),
        TrafficMirrorTargetId: z.string(),
        TrafficMirrorFilterId: z.string(),
        PacketLength: z.int().exactOptional(),
        SessionNumber: z.int(),
        VirtualNetworkId: z.int().exactOptional(),
        Description: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorSession: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
