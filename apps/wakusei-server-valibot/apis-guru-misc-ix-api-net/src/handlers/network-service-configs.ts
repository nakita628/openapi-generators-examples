import { os } from '@orpc/server'
import * as v from 'valibot'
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
      type: v.optional(v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc'])),
      inner_vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      outer_vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      network_service: v.optional(v.string()),
      connection: v.optional(v.string()),
      product_offering: v.optional(v.string()),
    }),
  )
  .output(v.array(NetworkServiceConfigSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('')),
      decommission_at: v.optional(v.string()),
    }),
  )
  .output(CancellationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
