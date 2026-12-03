import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersFaresAllfares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('economy'))),
          travelers: Schema.optionalKey(Schema.String),
          'fare-family': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('smart'))),
          trackingid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresBestfares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'trip-duration': Schema.String,
          range: Schema.String,
          'cabin-class': Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          trackingid: Schema.optionalKey(Schema.String),
          'fare-family': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          origin: Schema.optionalKey(Schema.String),
          'origin-name': Schema.optionalKey(Schema.String),
          destination: Schema.optionalKey(Schema.String),
          'destination-name': Schema.optionalKey(Schema.String),
          'travel-date': Schema.optionalKey(Schema.String),
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          'outbound-segments': Schema.optionalKey(Schema.String),
          'return-segments': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          fare: Schema.optionalKey(Schema.String),
          'net-fare': Schema.optionalKey(Schema.String),
          'fare-currency': Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkFfp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkItco: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'outbound-segments': Schema.String,
          fare: Schema.String,
          'fare-currency': Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          'return-segments': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          'net-fare': Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresFares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          segments: Schema.String,
          carriers: Schema.String,
          travelers: Schema.optionalKey(Schema.String),
          'fare-types': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('basic'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresLowestfares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          'fare-family': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('basic'))),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          'cabin-class': Schema.String,
          'trip-duration': Schema.String,
          email: Schema.String,
          lang: Schema.String,
          country: Schema.optionalKey(Schema.String),
          trackingid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndRouteOriginDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          catalogues: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('LH'))),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('LH'))),
          'new-routes': Schema.optionalKey(Schema.String),
          'old-routes': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('LH'))),
          origin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
