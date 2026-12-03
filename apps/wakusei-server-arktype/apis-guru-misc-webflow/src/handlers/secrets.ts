import { os } from '@orpc/server'
import { type } from 'arktype'
import { PostSecretsSchema, SecretSchema, SecretsSchema } from '../components'

export const getSecrets = os
  .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(SecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
  .input(PostSecretsSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretId = os
  .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(type({ secretId: type('string') }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecretsSecretId = os
  .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(
    type({
      secretId: type('string'),
      'data?': type({}),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
