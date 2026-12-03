import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const PlaybackRouter = t.router({
  getPlaybackBitrateTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(102400)))
            .annotate({ description: 'The bitrate. Defaults to 102400.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
