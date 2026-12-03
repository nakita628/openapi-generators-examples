import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ReverseGeocodeSchema } from '../components'

const t = initTRPC.create()

export const usReverseGeocodeLookupsRouter = t.router({
  postUsReverseGeocodeLookups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({ jsonSchemaExamples: [5] }),
          latitude: Schema.NullOr(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            ),
          ).annotate({
            description:
              'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          }),
          longitude: Schema.NullOr(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-180),
              Schema.isLessThanOrEqualTo(180),
            ),
          ).annotate({
            description:
              'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReverseGeocodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
