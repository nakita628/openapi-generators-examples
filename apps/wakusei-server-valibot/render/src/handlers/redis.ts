import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
        v.pipe(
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
      ),
      region: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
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
      ),
      environmentId: v.optional(
        v.pipe(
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
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(RedisWithCursorSchema))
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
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
    v.object({
      redisId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the Redis instance'))),
      plan: v.optional(RedisPlanSchema),
      maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
      persistenceMode: v.optional(PersistenceModeSchema),
      ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
