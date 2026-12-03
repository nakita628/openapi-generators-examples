import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(KeyValueWithCursorSchema))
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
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
    v.object({
      redisId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the Key Value instance'))),
      plan: v.optional(KeyValuePlanSchema),
      maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
      persistenceMode: v.optional(PersistenceModeSchema),
      ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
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
  .input(v.object({ redisId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
