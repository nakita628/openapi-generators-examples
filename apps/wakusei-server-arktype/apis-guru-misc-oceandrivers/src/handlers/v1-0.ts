import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV10CompareStationStationName = os
  .route({
    method: 'GET',
    path: '/v1.0/compareStation/{stationName}/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ stationName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetAemetStationStationNamePeriod = os
  .route({
    method: 'GET',
    path: '/v1.0/getAemetStation/{stationName}/{period}/',
    tags: ['ODWeather'],
    description: 'Get data from the aemet stations<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ stationName: type('string'), period: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetEasyWindEasywindId = os
  .route({
    method: 'GET',
    path: '/v1.0/getEasyWind/{easywindId}/',
    tags: ['ODWeather'],
    description: 'Get data from the easywind weather stations<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ easywindId: type('string'), period: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetEventStationsEventId = os
  .route({
    method: 'GET',
    path: '/v1.0/getEventStations/{eventId}/',
    tags: ['ODWeather'],
    description: 'Get stations in an event<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ eventId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetForecastPointsYatchclubidLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
    tags: ['ODWeather'],
    description: 'Get forecast points of a yatchclub<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ yatchclubid: type('string'), language: type('string') }))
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
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'inittime?': type('string'),
      'endtime?': type('string'),
      'days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      weather: type('string'),
      'wave?': type('string'),
      'entryid?': type('string'),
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
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'inittime?': type('string'),
      'endtime?': type('string'),
      'days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      weather: type('string'),
      'wave?': type('string'),
      'entryid?': type('string'),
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
  .input(type({ stationName: type('string'), period: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV10GetWeatherDisplayStationName = os
  .route({
    method: 'GET',
    path: '/v1.0/getWeatherDisplay/{stationName}/',
    tags: ['ODWeather'],
    description: 'Get data from the weather display software<br/>None',
    successDescription: 'No response was specified',
  })
  .input(type({ stationName: type('string'), period: type('string') }))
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
