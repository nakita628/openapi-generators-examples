import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const PlaybackRouter = t.router({
  getPlaybackBitrateTest: t.procedure
    .input(
      z.object({
        size: z
          .int32()
          .default(102400)
          .meta({ description: 'The bitrate. Defaults to 102400.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
