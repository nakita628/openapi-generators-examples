import { os } from '@orpc/server'
import * as z from 'zod'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

export const getAccountsApiKeySecrets = os
  .route({
    method: 'GET',
    path: '/accounts/{api_key}/secrets',
    tags: ['Secret Management'],
    summary: 'Retrieve API Secrets',
    successDescription: 'The list of your current API secrets',
  })
  .input(z.object({ api_key: z.string() }))
  .output(
    z.object({
      _embedded: z
        .object({
          secrets: z
            .array(SecretInfoSchema)
            .meta({ description: 'Array of API secrets' })
            .exactOptional(),
        })
        .meta({ description: 'The single `secrets` key returns an array of API secrets' })
        .exactOptional(),
      _links: SecretMgmtLinksSchema.exactOptional(),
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
    z.object({
      api_key: z.string(),
      secret: z
        .string()
        .meta({
          description:
            'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
          examples: ['example-4PI-secret'],
        }),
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
  .input(z.object({ api_key: z.string(), secret_id: z.string() }))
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
  .input(z.object({ api_key: z.string(), secret_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
