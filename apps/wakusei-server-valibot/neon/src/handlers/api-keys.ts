import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(
    v.pipe(
      v.array(ApiKeysListResponseItemSchema),
      v.metadata({
        examples: [
          [
            {
              id: 165432,
              name: 'mykey_1',
              created_at: '2022-11-15T20:13:35Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:22:51Z',
              last_used_from_addr: '192.0.2.255',
            },
            {
              id: 165433,
              name: 'mykey_2',
              created_at: '2022-11-15T20:12:36Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:15:04Z',
              last_used_from_addr: '192.0.2.255',
            },
          ],
        ],
      }),
    ),
  )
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
    v.object({
      key_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiKeyRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
