import { os } from '@orpc/server'
import * as z from 'zod'
import { CounterSchema, SecretSchema } from '../components'

export const getSecrets = os
  .route({
    method: 'GET',
    path: '/secrets',
    tags: ['config'],
    summary: 'Get Secrets',
    successDescription: 'List of found Secrets',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SecretSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({
    method: 'POST',
    path: '/secrets',
    tags: ['config'],
    summary: 'Create a new Secret',
    successStatus: 201,
    successDescription: 'Created Secret',
  })
  .input(SecretSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsId = os
  .route({
    method: 'GET',
    path: '/secrets/{id}',
    tags: ['config'],
    summary: 'Get Secret',
    description: 'Retrieve a Secret',
    successDescription: 'Found Secret',
  })
  .input(z.object({ id: z.string() }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecretsId = os
  .route({
    method: 'PUT',
    path: '/secrets/{id}',
    tags: ['config'],
    summary: 'Update Secret',
    description: 'Update a Secret',
    successDescription: 'Updated Secret',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsId = os
  .route({
    method: 'DELETE',
    path: '/secrets/{id}',
    tags: ['config'],
    summary: 'Delete Secret',
    description: 'Delete a Secret',
    successDescription: 'Secret has been deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsCount = os
  .route({
    method: 'GET',
    path: '/secrets/count',
    tags: ['config'],
    summary: 'Get the Secrets counter',
    successDescription: 'Number of Secrets in datastore',
  })
  .output(CounterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
