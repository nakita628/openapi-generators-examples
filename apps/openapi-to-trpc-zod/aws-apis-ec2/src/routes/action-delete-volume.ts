import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVolumeRouter = t.router({
  getActionDeleteVolume: t.procedure
    .input(
      z.object({
        VolumeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVolume: t.procedure
    .input(z.object({ Action: z.literal('DeleteVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
