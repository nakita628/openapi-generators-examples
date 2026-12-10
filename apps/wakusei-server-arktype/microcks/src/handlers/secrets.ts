import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(SecretSchema).array())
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
