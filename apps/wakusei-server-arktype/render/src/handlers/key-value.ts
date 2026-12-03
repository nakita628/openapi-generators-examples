import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(KeyValueWithCursorSchema).array())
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
  .input(type({ redisId: type('string') }))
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
  .input(type({ redisId: type('string') }))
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
    type({
      redisId: type('string'),
      'name?': type('string').describe('The name of the Key Value instance'),
      'plan?': KeyValuePlanSchema,
      'maxmemoryPolicy?': MaxmemoryPolicySchema,
      'persistenceMode?': PersistenceModeSchema,
      'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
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
  .input(type({ redisId: type('string') }))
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
  .input(type({ redisId: type('string') }))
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
  .input(type({ redisId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
