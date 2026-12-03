import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      environmentId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(RedisWithCursorSchema))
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
  .input(z.object({ redisId: z.string() }))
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
  .input(z.object({ redisId: z.string() }))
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
    z.object({
      redisId: z.string(),
      name: z.string().meta({ description: 'The name of the Redis instance' }).exactOptional(),
      plan: RedisPlanSchema.exactOptional(),
      maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
      persistenceMode: PersistenceModeSchema.exactOptional(),
      ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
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
  .input(z.object({ redisId: z.string() }))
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
  .input(z.object({ redisId: z.string() }))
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
  .input(z.object({ redisId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
