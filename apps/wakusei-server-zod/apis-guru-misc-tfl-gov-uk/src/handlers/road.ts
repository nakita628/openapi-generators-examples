import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../components'

export const getRoad = os
  .route({ method: 'GET', path: '/Road', tags: ['Road'], summary: 'Gets all roads managed by TfL' })
  .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaCategories = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Categories',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption categories',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadMetaSeverities = os
  .route({
    method: 'GET',
    path: '/Road/Meta/Severities',
    tags: ['Road'],
    summary: 'Gets a list of valid RoadDisruption severity codes',
  })
  .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadAllDisruptionDisruptionIds = os
  .route({
    method: 'GET',
    path: '/Road/all/Disruption/{disruptionIds}',
    tags: ['Road'],
    summary: 'Gets a list of active disruptions filtered by disruption Ids.',
  })
  .input(
    z.object({
      disruptionIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      stripContent: z.stringbool().exactOptional(),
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
    z.object({
      startDate: z.iso.datetime({ offset: true }),
      endDate: z.iso.datetime({ offset: true }),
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
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoadIdsDisruption = os
  .route({
    method: 'GET',
    path: '/Road/{ids}/Disruption',
    tags: ['Road'],
    summary: 'Get active disruptions, filtered by road ids',
  })
  .input(
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      stripContent: z.stringbool().exactOptional(),
      severities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      closures: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesRoadDisruptionSchema))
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
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
      'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesRoadCorridorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
