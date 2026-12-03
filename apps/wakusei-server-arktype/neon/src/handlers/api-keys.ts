import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
} from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api_keys',
    tags: ['API Key'],
    summary: 'Get a list of API keys',
    description:
      'Retrieves the API keys for your Neon account.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Returned the API keys for the Neon account',
  })
  .output(type(ApiKeysListResponseItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api_keys',
    tags: ['API Key'],
    summary: 'Create an API key',
    description:
      'Creates an API key.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Created an API key',
  })
  .input(ApiKeyCreateRequestSchema)
  .output(ApiKeyCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/api_keys/{key_id}',
    tags: ['API Key'],
    summary: 'Revoke an API key',
    description:
      'Revokes the specified API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for your Neon account.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Revoked the specified API key',
  })
  .input(
    type({
      key_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiKeyRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
