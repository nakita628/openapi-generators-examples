import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CancellationPolicySchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigSchema,
} from '../components'

export const getNetworkServiceConfigs = os
  .route({
    method: 'GET',
    path: '/network-service-configs',
    tags: ['network-service-configs'],
    description: 'Get all `network-service-config`s.',
    successDescription: 'List of: Polymorphic Network Service Config',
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
      type: z.enum(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']).exactOptional(),
      inner_vlan: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      outer_vlan: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      capacity: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      network_service: z.string().exactOptional(),
      connection: z.string().exactOptional(),
      product_offering: z.string().exactOptional(),
    }),
  )
  .output(z.array(NetworkServiceConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworkServiceConfigs = os
  .route({
    method: 'POST',
    path: '/network-service-configs',
    tags: ['network-service-configs'],
    description: 'Create a `network-service-config`.',
    successStatus: 201,
    successDescription: 'Polymorphic Network Service Config',
  })
  .input(NetworkServiceConfigRequestSchema)
  .output(NetworkServiceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkServiceConfigsId = os
  .route({
    method: 'GET',
    path: '/network-service-configs/{id}',
    tags: ['network-service-configs'],
    description: 'Get a `network-service-config`',
    successDescription: 'Polymorphic Network Service Config',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkServiceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworkServiceConfigsId = os
  .route({
    method: 'PUT',
    path: '/network-service-configs/{id}',
    tags: ['network-service-configs'],
    description: 'Update an exisiting `network-service-config`',
    successStatus: 202,
    successDescription: 'Polymorphic Network Service Config',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkServiceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworkServiceConfigsId = os
  .route({
    method: 'DELETE',
    path: '/network-service-configs/{id}',
    tags: ['network-service-configs'],
    description:
      'Request decommissioning the network service configuration.\n\nThe network service config will assume the state\n`decommission_requested`.\nThis will cascade to related resources like\n`network-feature-configs`.',
    successStatus: 202,
    successDescription: 'Polymorphic Network Service Config',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkServiceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworkServiceConfigsId = os
  .route({
    method: 'PATCH',
    path: '/network-service-configs/{id}',
    tags: ['network-service-configs'],
    description: 'Update parts of an exisiting `network-service-config`.',
    successStatus: 202,
    successDescription: 'Polymorphic Network Service Config',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkServiceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkServiceConfigsIdCancellationPolicy = os
  .route({
    method: 'GET',
    path: '/network-service-configs/{id}/cancellation-policy',
    tags: ['network-service-configs'],
    description:
      'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my subscription, *when will it be technically\ndecommissioned*?\nIf I cancel my subscription, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
    successDescription: 'Cancellation Policy',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      decommission_at: z.string().exactOptional(),
    }),
  )
  .output(CancellationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
