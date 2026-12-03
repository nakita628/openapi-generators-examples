import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVolumeRouter = t.router({
  getActionModifyVolume: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VolumeId: z.string(),
        Size: z.int().exactOptional(),
        VolumeType: z.enum(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3']).exactOptional(),
        Iops: z.int().exactOptional(),
        Throughput: z.int().exactOptional(),
        MultiAttachEnabled: z.boolean().exactOptional(),
        Action: z.literal('ModifyVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolume: t.procedure
    .input(z.object({ Action: z.literal('ModifyVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
