import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecretsSchema } from '../components'

export const getSecret = os
  .route({
    method: 'GET',
    path: '/secret/',
    tags: ['🧩 Secret Management'],
    summary: 'List all secrets',
    description: 'Get the list of all secrets without their value',
    successDescription: 'Secrets information',
  })
  .output(
    type({
      action: type("'getAllSecrets'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecret = os
  .route({
    method: 'POST',
    path: '/secret/',
    tags: ['🧩 Secret Management'],
    summary: 'Update a secret',
    description: 'Update a secret and override the value, the name cannot be overridden',
    successDescription: 'Secrets information',
  })
  .input(SecretsSchema)
  .output(
    type({
      action: type("'updateSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecret = os
  .route({
    method: 'PUT',
    path: '/secret/',
    tags: ['🧩 Secret Management'],
    summary: 'Create a secret',
    description: 'Add a secret',
    successDescription: 'Secrets information',
  })
  .input(SecretsSchema)
  .output(
    type({
      action: type("'addSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretName = os
  .route({
    method: 'GET',
    path: '/secret/{name}',
    tags: ['🧩 Secret Management'],
    summary: 'Get one secret',
    description: 'Get one secret by his unique name',
    successDescription: 'Secret information',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      action: type("'getSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretName = os
  .route({
    method: 'DELETE',
    path: '/secret/{name}',
    tags: ['🧩 Secret Management'],
    summary: 'Delete a secret',
    description: 'Remove the secret by his unique name',
    successDescription: 'Secret information',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      action: type("'deleteSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
