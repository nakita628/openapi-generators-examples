import { os } from '@orpc/server'
import * as v from 'valibot'
import { PostSecretsSchema, SecretSchema, SecretsSchema } from '../components'

export const getSecrets = os
  .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
  .output(SecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
  .input(PostSecretsSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretId = os
  .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(v.object({ secretId: v.string() }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecretsSecretId = os
  .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(
    v.object({
      secretId: v.string(),
      data: v.optional(v.object({})),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
