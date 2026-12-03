import { os } from '@orpc/server'
import * as z from 'zod'
import { RegistryCredentialRegistrySchema, RegistryCredentialSchema } from '../components'

export const getRegistrycredentials = os
  .route({
    method: 'GET',
    path: '/registrycredentials',
    tags: ['Registry Credentials'],
    summary: 'List registry credentials',
    description:
      'List registry credentials matching the provided filters. If no filters are provided, returns all registry credentials you have permissions to view.\n',
  })
  .input(
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      username: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegistryCredentialRegistrySchema),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(RegistryCredentialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistrycredentials = os
  .route({
    method: 'POST',
    path: '/registrycredentials',
    tags: ['Registry Credentials'],
    summary: 'Create registry credential',
    description: 'Create a new registry credential.',
  })
  .input(
    z.object({
      registry: RegistryCredentialRegistrySchema,
      name: z.string(),
      username: z.string(),
      authToken: z.string(),
      ownerId: z.string(),
    }),
  )
  .output(RegistryCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrycredentialsRegistryCredentialId = os
  .route({
    method: 'GET',
    path: '/registrycredentials/{registryCredentialId}',
    tags: ['Registry Credentials'],
    summary: 'Retrieve registry credential',
    description: 'Retrieve the registry credential with the provided ID.',
  })
  .input(z.object({ registryCredentialId: z.string() }))
  .output(RegistryCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistrycredentialsRegistryCredentialId = os
  .route({
    method: 'DELETE',
    path: '/registrycredentials/{registryCredentialId}',
    tags: ['Registry Credentials'],
    summary: 'Delete registry credential',
    description: 'Delete the registry credential with the provided ID.',
    successStatus: 204,
    successDescription: 'Registry credential deleted',
  })
  .input(z.object({ registryCredentialId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegistrycredentialsRegistryCredentialId = os
  .route({
    method: 'PATCH',
    path: '/registrycredentials/{registryCredentialId}',
    tags: ['Registry Credentials'],
    summary: 'Update registry credential',
    description:
      'Update the registry credential with the provided ID. Services that use this credential must be redeployed to use updated values.',
  })
  .input(
    z.object({
      registryCredentialId: z.string(),
      registry: RegistryCredentialRegistrySchema,
      name: z.string(),
      username: z.string(),
      authToken: z.string(),
    }),
  )
  .output(RegistryCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
