import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GeocodingResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeRouter = t.router({
  getGeocode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          reverse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          point: Schema.optionalKey(Schema.String),
          provider: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeocodingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
