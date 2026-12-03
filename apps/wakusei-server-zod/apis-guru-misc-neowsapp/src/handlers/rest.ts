import { os } from '@orpc/server'
import * as z from 'zod'
import {
  NearEarthObjectListSchema,
  NearEarthObjectSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

export const getRestV1Feed = os
  .route({
    method: 'GET',
    path: '/rest/v1/feed',
    tags: ['feed'],
    summary: 'Find Near Earth Objects by date',
    description:
      'Get a list of Near Earth Objects within a date range, The max range in one query is 7 days',
  })
  .input(
    z.object({
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      detailed: z.stringbool().exactOptional(),
    }),
  )
  .output(NearEarthObjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1FeedToday = os
  .route({
    method: 'GET',
    path: '/rest/v1/feed/today',
    tags: ['feed'],
    summary: 'Find Near Earth Objects for today',
    description: 'Get a list of Near Earth Objects for today',
  })
  .input(z.object({ detailed: z.stringbool().exactOptional() }))
  .output(NearEarthObjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1NeoBrowse = os
  .route({
    method: 'GET',
    path: '/rest/v1/neo/browse',
    tags: ['neo'],
    summary: 'Browse the Near Earth Objects service',
    description: 'Retieve a paginated list of Near Earth Objects',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(NearEarthObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1NeoSentry = os
  .route({
    method: 'GET',
    path: '/rest/v1/neo/sentry',
    tags: ['neosentry'],
    summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objects',
    description: 'Retrieves Near Earth Objects listed in the NASA sentry data set',
  })
  .input(
    z.object({
      is_active: z.stringbool().default(true).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(SentryObjectPagingDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1NeoSentryAsteroidId = os
  .route({
    method: 'GET',
    path: '/rest/v1/neo/sentry/{asteroid_id}',
    tags: ['neosentry'],
    summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objectby ID ',
    description: 'Retrieves Sentry Near Earth Object by ID',
  })
  .input(z.object({ asteroid_id: z.string() }))
  .output(SentryImpactRiskObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1NeoAsteroidId = os
  .route({
    method: 'GET',
    path: '/rest/v1/neo/{asteroid_id}',
    tags: ['neo'],
    summary: 'Find Near Earth Objects by id',
    description: 'Retrieve a Near Earth Objects with a given id',
  })
  .input(z.object({ asteroid_id: z.string() }))
  .output(NearEarthObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestV1Stats = os
  .route({
    method: 'GET',
    path: '/rest/v1/stats',
    tags: ['stats'],
    summary: 'Get the Near Earth Object data set totals',
    description: 'retrieveCurrentNeoStatistics',
  })
  .output(StatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
