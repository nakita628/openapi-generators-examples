import { os } from '@orpc/server'
import * as z from 'zod'
import { PostSecretsSchema, SecretSchema, SecretsSchema } from '../components'

export const getSecrets = os
  .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(SecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
  .input(PostSecretsSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretId = os
  .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(z.object({ secretId: z.string() }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecretsSecretId = os
  .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
  .input(
    z.object({
      secretId: z.string(),
      data: z.object({}).exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
    }),
  )
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
