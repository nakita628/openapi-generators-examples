import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiKeyDeleteResponseSchema,
  ApiKeySchema,
  ApiKeySchemaSchema,
  ApiKeysResponseSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['keys'],
    summary: 'Retrieve (metadata about) all keys.',
    successDescription: 'List of all keys',
  })
  .output(ApiKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys',
    tags: ['keys'],
    summary: 'Create an API Key',
    description:
      'Create an API Key with fine-grain access control. You can restrict access on both a per-collection and per-action level. The generated key is returned only during creation. You want to store this key carefully in a secure place.',
    successStatus: 201,
    successDescription: 'Created API key',
  })
  .input(ApiKeySchemaSchema)
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysKeyId = os
  .route({
    method: 'GET',
    path: '/keys/{keyId}',
    tags: ['keys'],
    summary: 'Retrieve (metadata about) a key',
    description:
      'Retrieve (metadata about) a key. Only the key prefix is returned when you retrieve a key. Due to security reasons, only the create endpoint returns the full API key.',
    successDescription: 'The key referenced by the ID',
  })
  .input(
    type({
      keyId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/keys/{keyId}',
    tags: ['keys'],
    summary: 'Delete an API key given its ID.',
    successDescription: 'The key referenced by the ID',
  })
  .input(
    type({
      keyId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiKeyDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
