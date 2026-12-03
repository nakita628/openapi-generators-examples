import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('getAllSecrets'), v.description('The id of the action')),
      data: v.object({
        secrets: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the secret to identify it more easily'),
                v.metadata({ examples: ['Password of my super secret user account'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret used as a reference on the value'),
                v.metadata({ examples: ['secret-password'] }),
              ),
            }),
          ),
          v.description('List of API version and status'),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('updateSecret'), v.description('The id of the action')),
      data: v.object({
        secrets: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the secret to identify it more easily'),
                v.metadata({ examples: ['Password of my super secret user account'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret used as a reference on the value'),
                v.metadata({ examples: ['secret-password'] }),
              ),
            }),
          ),
          v.description('List of API version and status'),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('addSecret'), v.description('The id of the action')),
      data: v.object({
        secrets: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the secret to identify it more easily'),
                v.metadata({ examples: ['Password of my super secret user account'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret used as a reference on the value'),
                v.metadata({ examples: ['secret-password'] }),
              ),
            }),
          ),
          v.description('List of API version and status'),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(v.object({ name: v.string() }))
  .output(
    v.object({
      action: v.pipe(v.literal('getSecret'), v.description('The id of the action')),
      data: v.object({
        secrets: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the secret to identify it more easily'),
                v.metadata({ examples: ['Password of my super secret user account'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret used as a reference on the value'),
                v.metadata({ examples: ['secret-password'] }),
              ),
            }),
          ),
          v.description('List of API version and status'),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(v.object({ name: v.string() }))
  .output(
    v.object({
      action: v.pipe(v.literal('deleteSecret'), v.description('The id of the action')),
      data: v.object({
        secrets: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the secret to identify it more easily'),
                v.metadata({ examples: ['Password of my super secret user account'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the secret used as a reference on the value'),
                v.metadata({ examples: ['secret-password'] }),
              ),
            }),
          ),
          v.description('List of API version and status'),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
