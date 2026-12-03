import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      location: v.string(),
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      include: v.optional(v.string()),
      lang: v.optional(v.string()),
      key: v.string(),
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
    v.object({
      location: v.string(),
      startdate: v.string(),
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      include: v.optional(v.string()),
      lang: v.optional(v.string()),
      key: v.string(),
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
    v.object({
      location: v.string(),
      startdate: v.string(),
      enddate: v.string(),
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      include: v.optional(v.string()),
      lang: v.optional(v.string()),
      key: v.string(),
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
    v.object({
      sendAsDatasource: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      allowAsynch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shortColumnNames: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      locations: v.optional(v.string()),
      aggregateHours: v.optional(v.string()),
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      key: v.optional(v.string()),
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
    v.object({
      maxDistance: v.optional(v.string()),
      shortColumnNames: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      endDateTime: v.optional(v.string()),
      aggregateHours: v.optional(v.string()),
      collectStationContributions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      startDateTime: v.optional(v.string()),
      maxStations: v.optional(v.string()),
      allowAsynch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      locations: v.optional(v.string()),
      includeNormals: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      key: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
