import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV10CompareStationStationName: oc
    .route({
      method: 'GET',
      path: '/v1.0/compareStation/{stationName}/',
      tags: ['ODWeather'],
      description: 'Get forecast and realtime information for known points<br/>None',
      successDescription: 'No response was specified',
    })
    .input(z.object({ stationName: z.string().default('cnarenal') })),
  getV10GetAemetStationStationNamePeriod: oc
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
    ),
  getV10GetEasyWindEasywindId: oc
    .route({
      method: 'GET',
      path: '/v1.0/getEasyWind/{easywindId}/',
      tags: ['ODWeather'],
      description: 'Get data from the easywind weather stations<br/>None',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        easywindId: z.string().default('EW013'),
        period: z.string().default('latestdata'),
      }),
    ),
  getV10GetEventStationsEventId: oc
    .route({
      method: 'GET',
      path: '/v1.0/getEventStations/{eventId}/',
      tags: ['ODWeather'],
      description: 'Get stations in an event<br/>None',
      successDescription: 'No response was specified',
    })
    .input(z.object({ eventId: z.string().default('trofeoprincesasofia') })),
  getV10GetForecastPointsYatchclubidLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
      tags: ['ODWeather'],
      description: 'Get forecast points of a yatchclub<br/>None',
      successDescription: 'No response was specified',
    })
    .input(z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() })),
  getV10GetForecastTimeSeriesLatitudeLongitude: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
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
    .input(
      z.object({
        stationName: z.string().default('boyaenderrocat'),
        period: z.string().default('lastdata'),
      }),
    ),
  getV10GetWeatherDisplayStationName: oc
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
    ),
  getV10GetWebCams: oc.route({
    method: 'GET',
    path: '/v1.0/getWebCams/',
    tags: ['ODWeather'],
    description: 'Get forecast and realtime information for known points<br/>None',
    successDescription: 'No response was specified',
  }),
}
