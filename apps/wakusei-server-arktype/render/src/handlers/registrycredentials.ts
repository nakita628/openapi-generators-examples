import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'username?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegistryCredentialRegistrySchema).array(),
        ),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(RegistryCredentialSchema).array())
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
    type({
      registry: RegistryCredentialRegistrySchema,
      name: 'string',
      username: 'string',
      authToken: 'string',
      ownerId: 'string',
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
  .input(type({ registryCredentialId: type('string') }))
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
  .input(type({ registryCredentialId: type('string') }))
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
    type({
      registryCredentialId: type('string'),
      registry: RegistryCredentialRegistrySchema,
      name: type('string'),
      username: type('string'),
      authToken: type('string'),
    }),
  )
  .output(RegistryCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
