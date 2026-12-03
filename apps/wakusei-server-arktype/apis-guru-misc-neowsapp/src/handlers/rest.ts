import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'start_date?': type('string'),
      'end_date?': type('string'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ asteroid_id: type('string') }))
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
  .input(type({ asteroid_id: type('string') }))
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
