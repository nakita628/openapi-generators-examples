import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v10Router = t.router({
  getV10CompareStationStationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cnarenal'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetAemetStationStationNamePeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('aeropuertopalma')),
          ),
          period: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('lastdata'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEasyWindEasywindId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          easywindId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('EW013'))),
          period: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latestdata'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEventStationsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('trofeoprincesasofia')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastPointsYatchclubidLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          yatchclubid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cnarenal'))),
          language: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(39.49))),
          longitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2.74))),
          inittime: Schema.optionalKey(Schema.String),
          endtime: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          weather: Schema.String,
          wave: Schema.optionalKey(Schema.String),
          entryid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesWrfLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(39.49))),
          longitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2.74))),
          inittime: Schema.optionalKey(Schema.String),
          endtime: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          weather: Schema.String,
          wave: Schema.optionalKey(Schema.String),
          entryid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetSocibWeatherStationStationNamePeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('boyaenderrocat')),
          ),
          period: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('lastdata'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWeatherDisplayStationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cnarenal'))),
          period: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latestdata'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWebCams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
