import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDetachVolumeRouter = t.router({
  getActionDetachVolume: t.procedure
    .input(
      z.object({
        Device: z.string().exactOptional(),
        Force: z.boolean().exactOptional(),
        InstanceId: z.string().exactOptional(),
        VolumeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DetachVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVolume: t.procedure
    .input(z.object({ Action: z.literal('DetachVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
