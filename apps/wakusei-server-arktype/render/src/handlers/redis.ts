import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CidrBlockAndDescriptionSchema,
  MaxmemoryPolicySchema,
  PersistenceModeSchema,
  RedisConnectionInfoSchema,
  RedisDetailSchema,
  RedisPOSTInputSchema,
  RedisPlanSchema,
  RedisWithCursorSchema,
  RegionSchema,
} from '../components'

export const getRedis = os
  .route({
    method: 'GET',
    path: '/redis',
    tags: ['Redis (Deprecated)'],
    summary: 'List Redis instances',
    description:
      'List Redis instances matching the provided filters. If no filters are provided, all Redis instances are returned.\nThis API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
  })
  .input(
    type({
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'region?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'environmentId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(RedisWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRedis = os
  .route({
    method: 'POST',
    path: '/redis',
    tags: ['Redis (Deprecated)'],
    summary: 'Create Redis instance',
    description:
      'Create a new Redis instance. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successStatus: 201,
  })
  .input(RedisPOSTInputSchema)
  .output(RedisDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRedisRedisId = os
  .route({
    method: 'GET',
    path: '/redis/{redisId}',
    tags: ['Redis (Deprecated)'],
    summary: 'Retrieve Redis instance',
    description:
      'Retrieve a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successDescription: 'Successful response',
  })
  .input(type({ redisId: type('string') }))
  .output(RedisDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRedisRedisId = os
  .route({
    method: 'DELETE',
    path: '/redis/{redisId}',
    tags: ['Redis (Deprecated)'],
    summary: 'Delete Redis instance',
    description:
      'Delete a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Redis instance deleted',
  })
  .input(type({ redisId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRedisRedisId = os
  .route({
    method: 'PATCH',
    path: '/redis/{redisId}',
    tags: ['Redis (Deprecated)'],
    summary: 'Update Redis instance',
    description:
      'Update a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successDescription: 'Updated',
  })
  .input(
    type({
      redisId: type('string'),
      'name?': type('string').describe('The name of the Redis instance'),
      'plan?': RedisPlanSchema,
      'maxmemoryPolicy?': MaxmemoryPolicySchema,
      'persistenceMode?': PersistenceModeSchema,
      'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
    }),
  )
  .output(RedisDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRedisRedisIdConnectionInfo = os
  .route({
    method: 'GET',
    path: '/redis/{redisId}/connection-info',
    tags: ['Redis (Deprecated)'],
    summary: 'Retrieve Redis connection info',
    description:
      'Retrieve connection info for a Redis instance by ID. Connection info includes sensitive information.\nThis API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successDescription: 'Successful response',
  })
  .input(type({ redisId: type('string') }))
  .output(RedisConnectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRedisRedisIdSuspend = os
  .route({
    method: 'POST',
    path: '/redis/{redisId}/suspend',
    tags: ['Redis (Deprecated)'],
    summary: 'Suspend Redis instance',
    description:
      'Suspend a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Service suspended successfully',
  })
  .input(type({ redisId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRedisRedisIdResume = os
  .route({
    method: 'POST',
    path: '/redis/{redisId}/resume',
    tags: ['Redis (Deprecated)'],
    summary: 'Resume Redis instance',
    description:
      'Resume a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Service resumed successfully',
  })
  .input(type({ redisId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
