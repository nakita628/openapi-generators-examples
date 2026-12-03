import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      state: v.optional(v.string()),
      state__is_not: v.optional(v.string()),
      managing_account: v.optional(v.string()),
      consuming_account: v.optional(v.string()),
      external_ref: v.optional(v.string()),
      type: v.optional(v.literal('route_server')),
      service_config: v.optional(v.string()),
      network_feature: v.optional(v.string()),
    }),
  )
  .output(v.array(NetworkFeatureConfigSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
