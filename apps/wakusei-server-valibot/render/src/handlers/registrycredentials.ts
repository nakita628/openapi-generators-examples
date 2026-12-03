import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegistryCredentialRegistrySchema),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(RegistryCredentialSchema))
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
    v.object({
      registry: RegistryCredentialRegistrySchema,
      name: v.string(),
      username: v.string(),
      authToken: v.string(),
      ownerId: v.string(),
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
  .input(v.object({ registryCredentialId: v.string() }))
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
  .input(v.object({ registryCredentialId: v.string() }))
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
    v.object({
      registryCredentialId: v.string(),
      registry: RegistryCredentialRegistrySchema,
      name: v.string(),
      username: v.string(),
      authToken: v.string(),
    }),
  )
  .output(RegistryCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
