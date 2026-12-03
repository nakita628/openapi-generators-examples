import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AirportResponseSchema } from '../components'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesAircraftAircraftCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aircraftCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('33P'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirlinesAirlineCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          airlineCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('LH'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsNearestLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(Schema.isInt32()),
          longitude: Schema.Number.check(Schema.isInt32()),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsAirportCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          airportCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TXL'))),
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          LHoperated: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AirportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCitiesCityCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cityCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('BER'))),
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCountriesCountryCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DK'))),
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
