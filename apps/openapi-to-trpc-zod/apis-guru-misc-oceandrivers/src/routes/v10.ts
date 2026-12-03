import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v10Router = t.router({
  getV10CompareStationStationName: t.procedure
    .input(z.object({ stationName: z.string().default('cnarenal') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetAemetStationStationNamePeriod: t.procedure
    .input(
      z.object({
        stationName: z.string().default('aeropuertopalma'),
        period: z.string().default('lastdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEasyWindEasywindId: t.procedure
    .input(
      z.object({
        easywindId: z.string().default('EW013'),
        period: z.string().default('latestdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetEventStationsEventId: t.procedure
    .input(z.object({ eventId: z.string().default('trofeoprincesasofia') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastPointsYatchclubidLanguageLanguage: t.procedure
    .input(z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesLatitudeLongitude: t.procedure
    .input(
      z.object({
        latitude: z.float32().default(39.49),
        longitude: z.float32().default(2.74),
        inittime: z.string().exactOptional(),
        endtime: z.string().exactOptional(),
        days: z.int32().exactOptional(),
        hours: z.int32().exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetForecastTimeSeriesWrfLatitudeLongitude: t.procedure
    .input(
      z.object({
        latitude: z.float32().default(39.49),
        longitude: z.float32().default(2.74),
        inittime: z.string().exactOptional(),
        endtime: z.string().exactOptional(),
        days: z.int32().exactOptional(),
        hours: z.int32().exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetSocibWeatherStationStationNamePeriod: t.procedure
    .input(
      z.object({
        stationName: z.string().default('boyaenderrocat'),
        period: z.string().default('lastdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWeatherDisplayStationName: t.procedure
    .input(
      z.object({
        stationName: z.string().default('cnarenal'),
        period: z.string().default('latestdata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV10GetWebCams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
