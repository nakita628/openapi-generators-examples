import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getV10CompareStationStationName: oc
    .route({
      method: 'GET',
      path: '/v1.0/compareStation/{stationName}/',
      tags: ['ODWeather'],
      description: 'Get forecast and realtime information for known points<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ stationName: type('string') })),
  getV10GetAemetStationStationNamePeriod: oc
    .route({
      method: 'GET',
      path: '/v1.0/getAemetStation/{stationName}/{period}/',
      tags: ['ODWeather'],
      description: 'Get data from the aemet stations<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ stationName: type('string'), period: type('string') })),
  getV10GetEasyWindEasywindId: oc
    .route({
      method: 'GET',
      path: '/v1.0/getEasyWind/{easywindId}/',
      tags: ['ODWeather'],
      description: 'Get data from the easywind weather stations<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ easywindId: type('string'), period: type('string') })),
  getV10GetEventStationsEventId: oc
    .route({
      method: 'GET',
      path: '/v1.0/getEventStations/{eventId}/',
      tags: ['ODWeather'],
      description: 'Get stations in an event<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ eventId: type('string') })),
  getV10GetForecastPointsYatchclubidLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
      tags: ['ODWeather'],
      description: 'Get forecast points of a yatchclub<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ yatchclubid: type('string'), language: type('string') })),
  getV10GetForecastTimeSeriesLatitudeLongitude: oc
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
    ),
  getV10GetForecastTimeSeriesWrfLatitudeLongitude: oc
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
    ),
  getV10GetSocibWeatherStationStationNamePeriod: oc
    .route({
      method: 'GET',
      path: '/v1.0/getSocibWeatherStation/{stationName}/{period}/',
      tags: ['ODWeather'],
      description: 'Get data from the socib bahia de palma buoy<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ stationName: type('string'), period: type('string') })),
  getV10GetWeatherDisplayStationName: oc
    .route({
      method: 'GET',
      path: '/v1.0/getWeatherDisplay/{stationName}/',
      tags: ['ODWeather'],
      description: 'Get data from the weather display software<br/>None',
      successDescription: 'No response was specified',
    })
    .input(type({ stationName: type('string'), period: type('string') })),
  getV10GetWebCams: oc.route({
    method: 'GET',
    path: '/v1.0/getWebCams/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  }),
}
