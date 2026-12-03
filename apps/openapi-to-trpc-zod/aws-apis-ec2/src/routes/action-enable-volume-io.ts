import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableVolumeIORouter = t.router({
  getActionEnableVolumeIO: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VolumeId: z.string(),
        Action: z.literal('EnableVolumeIO'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVolumeIO: t.procedure
    .input(z.object({ Action: z.literal('EnableVolumeIO'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
