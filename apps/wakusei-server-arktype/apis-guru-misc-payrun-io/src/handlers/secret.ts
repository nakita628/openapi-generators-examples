import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSecretSchema } from '../components'

export const getSecretSecretId = os
  .route({
    method: 'GET',
    path: '/Secret/{SecretId}',
    tags: ['Application'],
    summary: 'Get Application secret',
    description: 'Get the public visible Application secret object',
    successDescription: 'The application secret object.',
  })
  .input(type({ SecretId: type('string') }))
  .output(ApplicationSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecretSecretId = os
  .route({
    method: 'PUT',
    path: '/Secret/{SecretId}',
    tags: ['Application'],
    summary: 'Create a new Application secret',
    description: 'Create / update an Application secret at the given resource location',
    successStatus: 201,
    successDescription: 'The application secret object.',
  })
  .input(type({ SecretId: type('string') }))
  .output(ApplicationSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretSecretId = os
  .route({
    method: 'DELETE',
    path: '/Secret/{SecretId}',
    tags: ['Application'],
    summary: 'Deletes Application secret',
    description: 'Deletes an Application secret from the given resource location',
    successStatus: 204,
  })
  .input(type({ SecretId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
