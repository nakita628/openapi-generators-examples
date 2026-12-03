import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
} from '../components'

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api_key',
    tags: ['API Keys'],
    summary: 'List API Keys',
    description: 'Returns the API keys on the specified account. The key secret is not included.',
    successDescription: 'successful operation',
  })
  .input(type({ 'account_id?': type('string') }))
  .output(AccountApiKeyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKey = os
  .route({
    method: 'POST',
    path: '/api_key',
    tags: ['API Keys'],
    summary: 'Create API Key',
    description:
      'Creates a named API key on the specified account. The secret is returned only in this response.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'account_id?': type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
        .describe('Name for the API key. Must be unique on the account and at most 25 characters.'),
    }),
  )
  .output(AccountApiKeyCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeyApiKeyId = os
  .route({
    method: 'GET',
    path: '/api_key/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Get API Key',
    description: 'Returns one API key on the specified account. The key secret is not included.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      'account_id?': type('string'),
    }),
  )
  .output(AccountApiKeyGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiKeyApiKeyId = os
  .route({
    method: 'PUT',
    path: '/api_key/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Update API Key',
    description:
      "Updates an API key's name, or promotes it to the primary key. Provide at least one of `name` or `is_primary`. `is_primary` can only be set to `true`.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      'account_id?': type('string'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
      )
        .or('null')
        .describe(
          'New name for the API key. Must be unique on the account and at most 25 characters.',
        ),
      'is_primary?': type('boolean | null').describe(
        "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
      ),
    }),
  )
  .output(AccountApiKeyGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeyApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/api_key/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Delete API Key',
    description:
      'Deletes an API key. The primary key cannot be deleted. Promote another key first.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      'account_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
