import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'registry?': type('string').describe(
        'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
      ),
      'registry_name?': type('string').describe(
        'human readable name associated with registry record',
      ),
      'registry_pass?': type('string').describe(
        'Password portion of credential to use for this registry',
      ),
      'registry_type?': type('string').describe('Type of registry'),
      'registry_user?': type('string').describe(
        'Username portion of credential to use for this registry',
      ),
      'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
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
  .input(type({ registry: type('string') }))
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
    type({
      registry: type('string'),
      'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'registry_name?': type('string').describe(
        'human readable name associated with registry record',
      ),
      'registry_pass?': type('string').describe(
        'Password portion of credential to use for this registry',
      ),
      'registry_type?': type('string').describe('Type of registry'),
      'registry_user?': type('string').describe(
        'Username portion of credential to use for this registry',
      ),
      'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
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
  .input(type({ registry: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
