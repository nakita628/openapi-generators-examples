import { os } from '@orpc/server'
import * as z from 'zod'
import { RegistryConfigurationListSchema } from '../components'

export const getRegistries = os
  .route({
    method: 'GET',
    path: '/registries',
    tags: ['Registries'],
    summary: 'List configured registries',
    description: 'List all configured registries the system can/will watch',
    successDescription: 'Registry listing',
  })
  .output(RegistryConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistries = os
  .route({
    method: 'POST',
    path: '/registries',
    tags: ['Registries'],
    summary: 'Add a new registry',
    description: 'Adds a new registry to the system',
    successDescription: 'Saved registry configuration',
  })
  .input(
    z.object({
      validate: z.stringbool().exactOptional(),
      registry: z
        .string()
        .meta({
          description:
            'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
        })
        .exactOptional(),
      registry_name: z
        .string()
        .meta({ description: 'human readable name associated with registry record' })
        .exactOptional(),
      registry_pass: z
        .string()
        .meta({ description: 'Password portion of credential to use for this registry' })
        .exactOptional(),
      registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
      registry_user: z
        .string()
        .meta({ description: 'Username portion of credential to use for this registry' })
        .exactOptional(),
      registry_verify: z
        .boolean()
        .meta({ description: 'Use TLS/SSL verification for the registry URL' })
        .exactOptional(),
    }),
  )
  .output(RegistryConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistriesRegistry = os
  .route({
    method: 'GET',
    path: '/registries/{registry}',
    tags: ['Registries'],
    summary: 'Get a specific registry configuration',
    description: 'Get information on a specific registry',
    successDescription: 'Registry configuration',
  })
  .input(z.object({ registry: z.string() }))
  .output(RegistryConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRegistriesRegistry = os
  .route({
    method: 'PUT',
    path: '/registries/{registry}',
    tags: ['Registries'],
    summary: 'Update/replace a registry configuration',
    description: 'Replaces an existing registry record with the given record',
    successDescription: 'Updated registry configuration',
  })
  .input(
    z.object({
      registry: z.string(),
      validate: z.stringbool().exactOptional(),
      registry_name: z
        .string()
        .meta({ description: 'human readable name associated with registry record' })
        .exactOptional(),
      registry_pass: z
        .string()
        .meta({ description: 'Password portion of credential to use for this registry' })
        .exactOptional(),
      registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
      registry_user: z
        .string()
        .meta({ description: 'Username portion of credential to use for this registry' })
        .exactOptional(),
      registry_verify: z
        .boolean()
        .meta({ description: 'Use TLS/SSL verification for the registry URL' })
        .exactOptional(),
    }),
  )
  .output(RegistryConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistriesRegistry = os
  .route({
    method: 'DELETE',
    path: '/registries/{registry}',
    tags: ['Registries'],
    summary: 'Delete a registry configuration',
    description:
      'Delete a registry configuration record from the system. Does not remove any images.',
    successDescription: 'Delete success',
  })
  .input(z.object({ registry: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
