import { os } from '@orpc/server'
import * as z from 'zod'

export const getV10CompareStationStationName = os
  .route({
    method: 'GET',
    path: '/v1.0/compareStation/{stationName}/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  })
  .input(z.object({ stationName: z.string().default('cnarenal') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetAemetStationStationNamePeriod = os
  .route({
    method: 'GET',
    path: '/v1.0/getAemetStation/{stationName}/{period}/',
    tags: ['ODWeather'],
    description: 'Get data from the aemet stations<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      stationName: z.string().default('aeropuertopalma'),
      period: z.string().default('lastdata'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetEasyWindEasywindId = os
  .route({
    method: 'GET',
    path: '/v1.0/getEasyWind/{easywindId}/',
    tags: ['ODWeather'],
    description: 'Get data from the easywind weather stations<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({ easywindId: z.string().default('EW013'), period: z.string().default('latestdata') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetEventStationsEventId = os
  .route({
    method: 'GET',
    path: '/v1.0/getEventStations/{eventId}/',
    tags: ['ODWeather'],
    description: 'Get stations in an event<br/>None',
    successDescription: 'No response was specified',
  })
  .input(z.object({ eventId: z.string().default('trofeoprincesasofia') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetForecastPointsYatchclubidLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
    tags: ['ODWeather'],
    description: 'Get forecast points of a yatchclub<br/>None',
    successDescription: 'No response was specified',
  })
  .input(z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetForecastTimeSeriesLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/v1.0/getForecastTimeSeries/{latitude}/{longitude}/',
    tags: ['ODWeather'],
    description: 'Get timeseries forecast information<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(39.49),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(2.74),
      inittime: z.string().exactOptional(),
      endtime: z.string().exactOptional(),
      days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      hours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      weather: z.string(),
      wave: z.string().exactOptional(),
      entryid: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetForecastTimeSeriesWrfLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/v1.0/getForecastTimeSeriesWrf/{latitude}/{longitude}/',
    tags: ['ODWeather'],
    description: 'Get timeseries forecast information<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(39.49),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(2.74),
      inittime: z.string().exactOptional(),
      endtime: z.string().exactOptional(),
      days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      hours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      weather: z.string(),
      wave: z.string().exactOptional(),
      entryid: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetSocibWeatherStationStationNamePeriod = os
  .route({
    method: 'GET',
    path: '/v1.0/getSocibWeatherStation/{stationName}/{period}/',
    tags: ['ODWeather'],
    description: 'Get data from the socib bahia de palma buoy<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      stationName: z.string().default('boyaenderrocat'),
      period: z.string().default('lastdata'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetWeatherDisplayStationName = os
  .route({
    method: 'GET',
    path: '/v1.0/getWeatherDisplay/{stationName}/',
    tags: ['ODWeather'],
    description: 'Get data from the weather display software<br/>None',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      stationName: z.string().default('cnarenal'),
      period: z.string().default('latestdata'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetWebCams = os
  .route({
    method: 'GET',
    path: '/v1.0/getWebCams/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
