import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      detailed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(
    v.object({
      detailed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      is_active: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
  .input(v.object({ asteroid_id: v.string() }))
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
  .input(v.object({ asteroid_id: v.string() }))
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
