import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PortainerEcrDataSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistrySchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
} from '../components'

export const getRegistries = os
  .route({
    method: 'GET',
    path: '/registries',
    tags: ['registries'],
    summary: 'List Registries',
    description:
      'List all registries based on the current user authorizations.\nWill return all registries if using an administrator account otherwise it\nwill only return authorized registries.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .output(type(PortainerRegistrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistries = os
  .route({
    method: 'POST',
    path: '/registries',
    tags: ['registries'],
    summary: 'Create a new registry',
    description: 'Create a new registry.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(RegistriesRegistryCreatePayloadSchema)
  .output(PortainerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistriesId = os
  .route({
    method: 'GET',
    path: '/registries/{id}',
    tags: ['registries'],
    summary: 'Inspect a registry',
    description: 'Retrieve details about a registry.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PortainerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRegistriesId = os
  .route({
    method: 'PUT',
    path: '/registries/{id}',
    tags: ['registries'],
    summary: 'Update a registry',
    description: 'Update a registry\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Authentication: type('boolean').describe('Is authentication against this registry enabled'),
      'BaseURL?': type('string').describe('BaseURL is used for quay registry'),
      'Ecr?': PortainerEcrDataSchema.describe('ECR data'),
      Name: type('string').describe('Name that will be used to identify this registry'),
      'Password?': type('string').describe(
        'Password used to authenticate against this registry. required when Authentication is true',
      ),
      'Quay?': PortainerQuayRegistryDataSchema.describe('Quay data'),
      'RegistryAccesses?': PortainerRegistryAccessesSchema.describe('Registry access control'),
      URL: type('string').describe('URL or IP address of the Docker registry'),
      'Username?': type('string').describe(
        'Username used to authenticate against this registry. Required when Authentication is true',
      ),
    }),
  )
  .output(PortainerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistriesId = os
  .route({
    method: 'DELETE',
    path: '/registries/{id}',
    tags: ['registries'],
    summary: 'Remove a registry',
    description: 'Remove a registry\n**Access policy**: restricted',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistriesIdConfigure = os
  .route({
    method: 'POST',
    path: '/registries/{id}/configure',
    tags: ['registries'],
    summary: 'Configures a registry',
    description: 'Configures a registry.\n**Access policy**: restricted',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Authentication: type('boolean').describe('Is authentication against this registry enabled'),
      'Password?': type('string').describe(
        'Password used to authenticate against this registry. required when Authentication is true',
      ),
      'Region?': type('string').describe('ECR region'),
      'TLS?': type('boolean').describe('Use TLS'),
      'TLSCACertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe('The TLS CA certificate file'),
      'TLSCertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe('The TLS client certificate file'),
      'TLSKeyFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe('The TLS client key file'),
      'TLSSkipVerify?': type('boolean').describe(
        'Skip the verification of the server TLS certificate',
      ),
      'Username?': type('string').describe(
        'Username used to authenticate against this registry. Required when Authentication is true',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistriesPing = os
  .route({
    method: 'POST',
    path: '/registries/ping',
    tags: ['registries'],
    summary: 'Test registry connection',
    description:
      'Test connection to a registry with provided credentials\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(RegistriesRegistryPingPayloadSchema)
  .output(RegistriesRegistryPingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
