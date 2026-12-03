import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV10CompareStationStationName = os
  .route({
    method: 'GET',
    path: '/v1.0/compareStation/{stationName}/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  })
  .input(v.object({ stationName: v.optional(v.string(), 'cnarenal') }))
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
    v.object({
      stationName: v.optional(v.string(), 'aeropuertopalma'),
      period: v.optional(v.string(), 'lastdata'),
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
    v.object({
      easywindId: v.optional(v.string(), 'EW013'),
      period: v.optional(v.string(), 'latestdata'),
    }),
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
  .input(v.object({ eventId: v.optional(v.string(), 'trofeoprincesasofia') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetForecastPointsYatchclubidLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
    tags: ['ODWeather'],
    description: 'Get forecast points of a yatchclub<br/>None',
    successDescription: 'No response was specified',
  })
  .input(v.object({ yatchclubid: v.optional(v.string(), 'cnarenal'), language: v.string() }))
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
    v.object({
      latitude: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          '39.49',
        ),
        v.metadata({ default: 39.49 }),
      ),
      longitude: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          '2.74',
        ),
        v.metadata({ default: 2.74 }),
      ),
      inittime: v.optional(v.string()),
      endtime: v.optional(v.string()),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      hours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      weather: v.string(),
      wave: v.optional(v.string()),
      entryid: v.optional(v.string()),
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
    v.object({
      latitude: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          '39.49',
        ),
        v.metadata({ default: 39.49 }),
      ),
      longitude: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          '2.74',
        ),
        v.metadata({ default: 2.74 }),
      ),
      inittime: v.optional(v.string()),
      endtime: v.optional(v.string()),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      hours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      weather: v.string(),
      wave: v.optional(v.string()),
      entryid: v.optional(v.string()),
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
    v.object({
      stationName: v.optional(v.string(), 'boyaenderrocat'),
      period: v.optional(v.string(), 'lastdata'),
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
    v.object({
      stationName: v.optional(v.string(), 'cnarenal'),
      period: v.optional(v.string(), 'latestdata'),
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
