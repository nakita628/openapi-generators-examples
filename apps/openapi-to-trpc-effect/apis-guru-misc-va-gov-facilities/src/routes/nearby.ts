import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NearbyResponseSchema } from '../components'

const t = initTRPC.create()

export const nearbyRouter = t.router({
  getNearby: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          street_address: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String.annotate({ description: '##### or #####-####' })),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          drive_time: Schema.Literals([10, 20, 30, 40, 50, 60, 70, 80, 90]).pipe(
            Schema.withDecodingDefault(Effect.succeed(90)),
          ),
          'services[]': Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NearbyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
