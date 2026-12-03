import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v10Router = t.router({
  getV10CompareStationStationName: t.procedure
    .input(v.object({ stationName: v.optional(v.string(), 'cnarenal') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetAemetStationStationNamePeriod: t.procedure
    .input(
      v.object({
        stationName: v.optional(v.string(), 'aeropuertopalma'),
        period: v.optional(v.string(), 'lastdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEasyWindEasywindId: t.procedure
    .input(
      v.object({
        easywindId: v.optional(v.string(), 'EW013'),
        period: v.optional(v.string(), 'latestdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEventStationsEventId: t.procedure
    .input(v.object({ eventId: v.optional(v.string(), 'trofeoprincesasofia') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastPointsYatchclubidLanguageLanguage: t.procedure
    .input(v.object({ yatchclubid: v.optional(v.string(), 'cnarenal'), language: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          39.49,
        ),
        longitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          2.74,
        ),
        inittime: v.optional(v.string()),
        endtime: v.optional(v.string()),
        days: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        hours: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        weather: v.string(),
        wave: v.optional(v.string()),
        entryid: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesWrfLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          39.49,
        ),
        longitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          2.74,
        ),
        inittime: v.optional(v.string()),
        endtime: v.optional(v.string()),
        days: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        hours: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        weather: v.string(),
        wave: v.optional(v.string()),
        entryid: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetSocibWeatherStationStationNamePeriod: t.procedure
    .input(
      v.object({
        stationName: v.optional(v.string(), 'boyaenderrocat'),
        period: v.optional(v.string(), 'lastdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWeatherDisplayStationName: t.procedure
    .input(
      v.object({
        stationName: v.optional(v.string(), 'cnarenal'),
        period: v.optional(v.string(), 'latestdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWebCams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
