import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const PlaybackRouter = t.router({
  getPlaybackBitrateTest: t.procedure
    .input(
      v.object({
        size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            102400,
          ),
          v.description('The bitrate. Defaults to 102400.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
