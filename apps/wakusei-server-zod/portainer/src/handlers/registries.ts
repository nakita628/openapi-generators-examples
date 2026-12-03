import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(PortainerRegistrySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Authentication: z
        .boolean()
        .meta({
          description: 'Is authentication against this registry enabled',
          examples: [false],
        }),
      BaseURL: z
        .string()
        .meta({
          description: 'BaseURL is used for quay registry',
          examples: ['registry.mydomain.tld:2375'],
        })
        .exactOptional(),
      Ecr: PortainerEcrDataSchema.meta({ description: 'ECR data' }).exactOptional(),
      Name: z
        .string()
        .meta({
          description: 'Name that will be used to identify this registry',
          examples: ['my-registry'],
        }),
      Password: z
        .string()
        .meta({
          description:
            'Password used to authenticate against this registry. required when Authentication is true',
          examples: ['registry_password'],
        })
        .exactOptional(),
      Quay: PortainerQuayRegistryDataSchema.meta({ description: 'Quay data' }).exactOptional(),
      RegistryAccesses: PortainerRegistryAccessesSchema.meta({
        description: 'Registry access control',
      }).exactOptional(),
      URL: z
        .string()
        .meta({
          description: 'URL or IP address of the Docker registry',
          examples: ['registry.mydomain.tld:2375'],
        }),
      Username: z
        .string()
        .meta({
          description:
            'Username used to authenticate against this registry. Required when Authentication is true',
          examples: ['registry_user'],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Authentication: z
        .boolean()
        .meta({
          description: 'Is authentication against this registry enabled',
          examples: [false],
        }),
      Password: z
        .string()
        .meta({
          description:
            'Password used to authenticate against this registry. required when Authentication is true',
          examples: ['registry_password'],
        })
        .exactOptional(),
      Region: z.string().meta({ description: 'ECR region' }).exactOptional(),
      TLS: z
        .boolean()
        .meta({ description: 'Use TLS', examples: [true] })
        .exactOptional(),
      TLSCACertFile: z
        .array(z.int32())
        .meta({ description: 'The TLS CA certificate file' })
        .exactOptional(),
      TLSCertFile: z
        .array(z.int32())
        .meta({ description: 'The TLS client certificate file' })
        .exactOptional(),
      TLSKeyFile: z
        .array(z.int32())
        .meta({ description: 'The TLS client key file' })
        .exactOptional(),
      TLSSkipVerify: z
        .boolean()
        .meta({
          description: 'Skip the verification of the server TLS certificate',
          examples: [false],
        })
        .exactOptional(),
      Username: z
        .string()
        .meta({
          description:
            'Username used to authenticate against this registry. Required when Authentication is true',
          examples: ['registry_user'],
        })
        .exactOptional(),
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
