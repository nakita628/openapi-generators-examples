import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.literal('getAllSecrets').meta({ description: 'The id of the action' }),
      data: z.object({
        secrets: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description of the secret to identify it more easily',
                  examples: ['Password of my super secret user account'],
                }),
              name: z
                .string()
                .meta({
                  description: 'The name of the secret used as a reference on the value',
                  examples: ['secret-password'],
                }),
            }),
          )
          .meta({ description: 'List of API version and status' }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('updateSecret').meta({ description: 'The id of the action' }),
      data: z.object({
        secrets: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description of the secret to identify it more easily',
                  examples: ['Password of my super secret user account'],
                }),
              name: z
                .string()
                .meta({
                  description: 'The name of the secret used as a reference on the value',
                  examples: ['secret-password'],
                }),
            }),
          )
          .meta({ description: 'List of API version and status' }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('addSecret').meta({ description: 'The id of the action' }),
      data: z.object({
        secrets: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description of the secret to identify it more easily',
                  examples: ['Password of my super secret user account'],
                }),
              name: z
                .string()
                .meta({
                  description: 'The name of the secret used as a reference on the value',
                  examples: ['secret-password'],
                }),
            }),
          )
          .meta({ description: 'List of API version and status' }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(z.object({ name: z.string() }))
  .output(
    z.object({
      action: z.literal('getSecret').meta({ description: 'The id of the action' }),
      data: z.object({
        secrets: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description of the secret to identify it more easily',
                  examples: ['Password of my super secret user account'],
                }),
              name: z
                .string()
                .meta({
                  description: 'The name of the secret used as a reference on the value',
                  examples: ['secret-password'],
                }),
            }),
          )
          .meta({ description: 'List of API version and status' }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(z.object({ name: z.string() }))
  .output(
    z.object({
      action: z.literal('deleteSecret').meta({ description: 'The id of the action' }),
      data: z.object({
        secrets: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description of the secret to identify it more easily',
                  examples: ['Password of my super secret user account'],
                }),
              name: z
                .string()
                .meta({
                  description: 'The name of the secret used as a reference on the value',
                  examples: ['secret-password'],
                }),
            }),
          )
          .meta({ description: 'List of API version and status' }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
