import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CidrBlockAndDescriptionSchema,
  KeyValueConnectionInfoSchema,
  KeyValueDetailSchema,
  KeyValuePOSTInputSchema,
  KeyValuePlanSchema,
  KeyValueWithCursorSchema,
  MaxmemoryPolicySchema,
  PersistenceModeSchema,
  RegionSchema,
} from '../components'

export const getKeyValue = os
  .route({
    method: 'GET',
    path: '/key-value',
    tags: ['Key Value'],
    summary: 'List Key Value instances',
    description:
      'List Key Value instances matching the provided filters. If no filters are provided, all Key Value instances are returned.\n',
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
  .output(z.array(KeyValueWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeyValue = os
  .route({
    method: 'POST',
    path: '/key-value',
    tags: ['Key Value'],
    summary: 'Create Key Value instance',
    description: 'Create a new Key Value instance.\n',
    successStatus: 201,
  })
  .input(KeyValuePOSTInputSchema)
  .output(KeyValueDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeyValueRedisId = os
  .route({
    method: 'GET',
    path: '/key-value/{redisId}',
    tags: ['Key Value'],
    summary: 'Retrieve Key Value instance',
    description: 'Retrieve a Key Value instance by ID.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ redisId: z.string() }))
  .output(KeyValueDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeyValueRedisId = os
  .route({
    method: 'DELETE',
    path: '/key-value/{redisId}',
    tags: ['Key Value'],
    summary: 'Delete Key Value instance',
    description: 'Delete a Key Value instance by ID.\n',
    successStatus: 204,
    successDescription: 'Key Value instance deleted',
  })
  .input(z.object({ redisId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchKeyValueRedisId = os
  .route({
    method: 'PATCH',
    path: '/key-value/{redisId}',
    tags: ['Key Value'],
    summary: 'Update Key Value instance',
    description:
      'Update a Key Value instance by ID. Note that changing your plan, max memory policy, or persistence mode will restart your Key Value instance.\n',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      redisId: z.string(),
      name: z.string().meta({ description: 'The name of the Key Value instance' }).exactOptional(),
      plan: KeyValuePlanSchema.exactOptional(),
      maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
      persistenceMode: PersistenceModeSchema.exactOptional(),
      ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    }),
  )
  .output(KeyValueDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeyValueRedisIdConnectionInfo = os
  .route({
    method: 'GET',
    path: '/key-value/{redisId}/connection-info',
    tags: ['Key Value'],
    summary: 'Retrieve Key Value connection info',
    description:
      'Retrieve connection info for a Key Value instance by ID. Connection info includes sensitive information.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ redisId: z.string() }))
  .output(KeyValueConnectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeyValueRedisIdSuspend = os
  .route({
    method: 'POST',
    path: '/key-value/{redisId}/suspend',
    tags: ['Key Value'],
    summary: 'Suspend Key Value instance',
    description: 'Suspend a Key Value instance by ID.\n',
    successStatus: 202,
    successDescription: 'Service suspended successfully',
  })
  .input(z.object({ redisId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeyValueRedisIdResume = os
  .route({
    method: 'POST',
    path: '/key-value/{redisId}/resume',
    tags: ['Key Value'],
    summary: 'Resume Key Value instance',
    description: 'Resume a Key Value instance by ID.\n',
    successStatus: 202,
    successDescription: 'Service resumed successfully',
  })
  .input(z.object({ redisId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
