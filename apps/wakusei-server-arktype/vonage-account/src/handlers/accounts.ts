import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

export const getAccountsApiKeySecrets = os
  .route({
    method: 'GET',
    path: '/accounts/{api_key}/secrets',
    tags: ['Secret Management'],
    summary: 'Retrieve API Secrets',
    successDescription: 'The list of your current API secrets',
  })
  .input(type({ api_key: type('string') }))
  .output(
    type({
      '_embedded?': type({
        'secrets?': type(SecretInfoSchema).array().describe('Array of API secrets'),
      }).describe('The single `secrets` key returns an array of API secrets'),
      '_links?': SecretMgmtLinksSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsApiKeySecrets = os
  .route({
    method: 'POST',
    path: '/accounts/{api_key}/secrets',
    tags: ['Secret Management'],
    summary: 'Create API Secret',
    successStatus: 201,
    successDescription: 'Secret created',
  })
  .input(
    type({
      api_key: type('string'),
      secret: type('string').describe(
        'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
      ),
    }),
  )
  .output(SecretInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsApiKeySecretsSecretId = os
  .route({
    method: 'GET',
    path: '/accounts/{api_key}/secrets/{secret_id}',
    tags: ['Secret Management'],
    summary: 'Retrieve one API Secret',
    successDescription: 'API secret response',
  })
  .input(type({ api_key: type('string'), secret_id: type('string') }))
  .output(SecretInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsApiKeySecretsSecretId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{api_key}/secrets/{secret_id}',
    tags: ['Secret Management'],
    summary: 'Revoke an API Secret',
    successStatus: 204,
    successDescription: 'Revoked secret response (without body content)',
  })
  .input(type({ api_key: type('string'), secret_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
