import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PortainerRegistrySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Authentication: v.pipe(
        v.boolean(),
        v.description('Is authentication against this registry enabled'),
        v.metadata({ examples: [false] }),
      ),
      BaseURL: v.optional(
        v.pipe(
          v.string(),
          v.description('BaseURL is used for quay registry'),
          v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
        ),
      ),
      Ecr: v.optional(v.pipe(PortainerEcrDataSchema, v.description('ECR data'))),
      Name: v.pipe(
        v.string(),
        v.description('Name that will be used to identify this registry'),
        v.metadata({ examples: ['my-registry'] }),
      ),
      Password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Password used to authenticate against this registry. required when Authentication is true',
          ),
          v.metadata({ examples: ['registry_password'] }),
        ),
      ),
      Quay: v.optional(v.pipe(PortainerQuayRegistryDataSchema, v.description('Quay data'))),
      RegistryAccesses: v.optional(
        v.pipe(PortainerRegistryAccessesSchema, v.description('Registry access control')),
      ),
      URL: v.pipe(
        v.string(),
        v.description('URL or IP address of the Docker registry'),
        v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
      ),
      Username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Username used to authenticate against this registry. Required when Authentication is true',
          ),
          v.metadata({ examples: ['registry_user'] }),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Authentication: v.pipe(
        v.boolean(),
        v.description('Is authentication against this registry enabled'),
        v.metadata({ examples: [false] }),
      ),
      Password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Password used to authenticate against this registry. required when Authentication is true',
          ),
          v.metadata({ examples: ['registry_password'] }),
        ),
      ),
      Region: v.optional(v.pipe(v.string(), v.description('ECR region'))),
      TLS: v.optional(
        v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] })),
      ),
      TLSCACertFile: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('The TLS CA certificate file'),
        ),
      ),
      TLSCertFile: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('The TLS client certificate file'),
        ),
      ),
      TLSKeyFile: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('The TLS client key file'),
        ),
      ),
      TLSSkipVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Skip the verification of the server TLS certificate'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Username used to authenticate against this registry. Required when Authentication is true',
          ),
          v.metadata({ examples: ['registry_user'] }),
        ),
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
