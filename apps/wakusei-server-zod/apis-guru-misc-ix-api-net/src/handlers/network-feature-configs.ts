import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      state: z.string().exactOptional(),
      state__is_not: z.string().exactOptional(),
      managing_account: z.string().exactOptional(),
      consuming_account: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
      type: z.literal('route_server').exactOptional(),
      service_config: z.string().exactOptional(),
      network_feature: z.string().exactOptional(),
    }),
  )
  .output(z.array(NetworkFeatureConfigSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkFeatureConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
