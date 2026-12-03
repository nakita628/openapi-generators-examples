import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      location: type('string'),
      'contentType?': type('string'),
      'unitGroup?': type('string'),
      'include?': type('string'),
      'lang?': type('string'),
      key: type('string'),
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
    type({
      location: type('string'),
      startdate: type('string'),
      'contentType?': type('string'),
      'unitGroup?': type('string'),
      'include?': type('string'),
      'lang?': type('string'),
      key: type('string'),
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
    type({
      location: type('string'),
      startdate: type('string'),
      enddate: type('string'),
      'contentType?': type('string'),
      'unitGroup?': type('string'),
      'include?': type('string'),
      'lang?': type('string'),
      key: type('string'),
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
    type({
      'sendAsDatasource?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'locations?': type('string'),
      'aggregateHours?': type('string'),
      'contentType?': type('string'),
      'unitGroup?': type('string'),
      'key?': type('string'),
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
    type({
      'maxDistance?': type('string'),
      'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'endDateTime?': type('string'),
      'aggregateHours?': type('string'),
      'collectStationContributions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startDateTime?': type('string'),
      'maxStations?': type('string'),
      'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'locations?': type('string'),
      'includeNormals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentType?': type('string'),
      'unitGroup?': type('string'),
      'key?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
