import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetworkFeatureConfigRequestSchema, NetworkFeatureConfigSchema } from '../components'

export const getNetworkFeatureConfigs = os
  .route({
    method: 'GET',
    path: '/network-feature-configs',
    tags: ['network-feature-configs'],
    description: 'Get all network feature configs.',
    successDescription: 'List of: Polymorphic Network Feature Config',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('string'),
      'state__is_not?': type('string'),
      'managing_account?': type('string'),
      'consuming_account?': type('string'),
      'external_ref?': type('string'),
      'type?': type("'route_server'"),
      'service_config?': type('string'),
      'network_feature?': type('string'),
    }),
  )
  .output(type(NetworkFeatureConfigSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworkFeatureConfigs = os
  .route({
    method: 'POST',
    path: '/network-feature-configs',
    tags: ['network-feature-configs'],
    description:
      'Create a configuration for a `NetworkFeature`\ndefined in the `NetworkFeature`s collection.',
    successStatus: 201,
    successDescription: 'Polymorphic Network Feature Config',
  })
  .input(NetworkFeatureConfigRequestSchema)
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkFeatureConfigsId = os
  .route({
    method: 'GET',
    path: '/network-feature-configs/{id}',
    tags: ['network-feature-configs'],
    description: 'Get a single network feature config.',
    successDescription: 'Polymorphic Network Feature Config',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworkFeatureConfigsId = os
  .route({
    method: 'PUT',
    path: '/network-feature-configs/{id}',
    tags: ['network-feature-configs'],
    description: 'Update a network feature configuration',
    successStatus: 202,
    successDescription: 'Polymorphic Network Feature Config',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworkFeatureConfigsId = os
  .route({
    method: 'DELETE',
    path: '/network-feature-configs/{id}',
    tags: ['network-feature-configs'],
    description:
      'Remove a network feature config.\n\nThe network feature config will be marked as\n`decommission_requested`.\nDecommissioning a network feature config will not\ncascade to related services or service configs.',
    successStatus: 202,
    successDescription: 'Polymorphic Network Feature Config',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworkFeatureConfigsId = os
  .route({
    method: 'PATCH',
    path: '/network-feature-configs/{id}',
    tags: ['network-feature-configs'],
    description: 'Update parts of a network feature configuration',
    successStatus: 202,
    successDescription: 'Polymorphic Network Feature Config',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
