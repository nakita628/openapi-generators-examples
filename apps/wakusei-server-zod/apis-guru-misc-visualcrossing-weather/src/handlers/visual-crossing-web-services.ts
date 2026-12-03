import { os } from '@orpc/server'
import * as z from 'zod'

export const getVisualCrossingWebServicesRestServicesTimelineLocation = os
  .route({
    method: 'GET',
    path: '/VisualCrossingWebServices/rest/services/timeline/{location}',
    tags: ['Timeline Weather API (15-day forecast request)'],
    summary: 'Historical and Forecast Weather API',
    description:
      'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
    successDescription: 'Auto generated using Swagger Inspector',
  })
  .input(
    z.object({
      location: z.string(),
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      include: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdate = os
  .route({
    method: 'GET',
    path: '/VisualCrossingWebServices/rest/services/timeline/{location}/{startdate}',
    tags: ['Timeline Weather API (single date request)'],
    summary: 'Historical and Forecast Weather API',
    description:
      'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
    successDescription: 'Auto generated using Swagger Inspector',
  })
  .input(
    z.object({
      location: z.string(),
      startdate: z.string(),
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      include: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate = os
  .route({
    method: 'GET',
    path: '/VisualCrossingWebServices/rest/services/timeline/{location}/{startdate}/{enddate}',
    tags: ['Timeline Weather API (date range request)'],
    summary: 'Historical and Forecast Weather API',
    description:
      'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
    successDescription: 'Auto generated using Swagger Inspector',
  })
  .input(
    z.object({
      location: z.string(),
      startdate: z.string(),
      enddate: z.string(),
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      include: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVisualCrossingWebServicesRestServicesWeatherdataForecast = os
  .route({
    method: 'GET',
    path: '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    tags: ['Weather Forecast'],
    summary: 'Weather Forecast API',
    description:
      'Provides access to weather forecast information. The forecast is available for up to 15 days at the hourly, 12 hour and daily summary level.',
    successDescription: 'Auto generated using Swagger Inspector',
  })
  .input(
    z.object({
      sendAsDatasource: z.stringbool().exactOptional(),
      allowAsynch: z.stringbool().exactOptional(),
      shortColumnNames: z.stringbool().exactOptional(),
      locations: z.string().exactOptional(),
      aggregateHours: z.string().exactOptional(),
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      key: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVisualCrossingWebServicesRestServicesWeatherdataHistory = os
  .route({
    method: 'GET',
    path: '/VisualCrossingWebServices/rest/services/weatherdata/history',
    tags: ['Historical Weather'],
    summary: 'Retrieves hourly or daily historical weather records.',
    description:
      'The weather history data is suitable for retrieving hourly or daily historical weather records.',
    successDescription: 'Auto generated using Swagger Inspector',
  })
  .input(
    z.object({
      maxDistance: z.string().exactOptional(),
      shortColumnNames: z.stringbool().exactOptional(),
      endDateTime: z.string().exactOptional(),
      aggregateHours: z.string().exactOptional(),
      collectStationContributions: z.stringbool().exactOptional(),
      startDateTime: z.string().exactOptional(),
      maxStations: z.string().exactOptional(),
      allowAsynch: z.stringbool().exactOptional(),
      locations: z.string().exactOptional(),
      includeNormals: z.stringbool().exactOptional(),
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      key: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
