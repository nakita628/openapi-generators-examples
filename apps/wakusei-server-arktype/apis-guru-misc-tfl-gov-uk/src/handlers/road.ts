import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../components'

export const getRoad = os
  .route({ method: 'GET', path: '/Road', tags: ['Road'], summary: 'Gets all roads managed by TfL' })
  .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaCategories = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Categories',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption categories',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaSeverities = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Severities',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption severity codes',
  })
  .output(type(TflApiPresentationEntitiesStatusSeveritySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadAllDisruptionDisruptionIds = os
  .route({
    method: 'GET',
    path: '/Road/all/Disruption/{disruptionIds}',
    tags: ['Road'],
    summary: 'Gets a list of active disruptions filtered by disruption Ids.',
  })
  .input(
    type({
      disruptionIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(TflApiPresentationEntitiesRoadDisruptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadAllStreetDisruption = os
  .route({
    method: 'GET',
    path: '/Road/all/Street/Disruption',
    tags: ['Road'],
    summary:
      'Gets a list of disrupted streets. If no date filters are provided, current disruptions are returned.',
  })
  .input(
    type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadIds = os
  .route({
    method: 'GET',
    path: '/Road/{ids}',
    tags: ['Road'],
    summary: 'Gets the road with the specified id (e.g. A1)',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadIdsDisruption = os
  .route({
    method: 'GET',
    path: '/Road/{ids}/Disruption',
    tags: ['Road'],
    summary: 'Get active disruptions, filtered by road ids',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'stripContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'severities?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'closures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesRoadDisruptionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadIdsStatus = os
  .route({
    method: 'GET',
    path: '/Road/{ids}/Status',
    tags: ['Road'],
    summary:
      'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'dateRangeNullable.startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateRangeNullable.endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesRoadCorridorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
