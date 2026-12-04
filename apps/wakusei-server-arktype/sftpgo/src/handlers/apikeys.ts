import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

export const getApikeys = os
  .route({
    method: 'GET',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Get API keys',
    description:
      'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(APIKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApikeys = os
  .route({
    method: 'POST',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Add API key',
    description: 'Adds a new API key',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(APIKeySchema)
  .output(type({ 'mesage?': 'string', 'key?': type('string').describe('generated API key') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApikeysId = os
  .route({
    method: 'GET',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Find API key by id',
    description:
      'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApikeysId = os
  .route({
    method: 'PUT',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Update API key',
    description:
      'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').describe('User friendly key name'),
      'key?': type('string').describe(
        'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
      ),
      'scope?': APIKeyScopeSchema,
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'last_use_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        ),
      'expires_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('expiration time as unix timestamp in milliseconds'),
      'description?': type('string').describe('optional description'),
      'user?': type('string').describe(
        'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
      ),
      'admin?': type('string').describe(
        'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApikeysId = os
  .route({
    method: 'DELETE',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Delete API key',
    description: 'Deletes an existing API key',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
