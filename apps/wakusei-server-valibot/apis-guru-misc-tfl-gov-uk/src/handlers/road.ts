import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../components'

export const getRoad = os
  .route({ method: 'GET', path: '/Road', tags: ['Road'], summary: 'Gets all roads managed by TfL' })
  .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaCategories = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Categories',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption categories',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaSeverities = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Severities',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption severity codes',
  })
  .output(v.array(TflApiPresentationEntitiesStatusSeveritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadAllDisruptionDisruptionIds = os
  .route({
    method: 'GET',
    path: '/Road/all/Disruption/{disruptionIds}',
    tags: ['Road'],
    summary: 'Gets a list of active disruptions filtered by disruption Ids.',
  })
  .input(
    v.object({
      disruptionIds: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      stripContent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadIdsDisruption = os
  .route({
    method: 'GET',
    path: '/Road/{ids}/Disruption',
    tags: ['Road'],
    summary: 'Get active disruptions, filtered by road ids',
  })
  .input(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      stripContent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      severities: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      closures: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesRoadDisruptionSchema))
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
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'dateRangeNullable.startDate': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'dateRangeNullable.endDate': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
