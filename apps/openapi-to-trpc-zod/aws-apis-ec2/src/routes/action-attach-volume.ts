import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAttachVolumeRouter = t.router({
  getActionAttachVolume: t.procedure
    .input(
      z.object({
        Device: z.string(),
        InstanceId: z.string(),
        VolumeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AttachVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVolume: t.procedure
    .input(z.object({ Action: z.literal('AttachVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
