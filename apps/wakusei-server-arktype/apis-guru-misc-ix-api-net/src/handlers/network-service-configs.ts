import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'type?': type("'exchange_lan' | 'p2p_vc' | 'p2mp_vc' | 'mp2mp_vc' | 'cloud_vc'"),
      'inner_vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outer_vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capacity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'network_service?': type('string'),
      'connection?': type('string'),
      'product_offering?': type('string'),
    }),
  )
  .output(type(NetworkServiceConfigSchema).array())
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe('') }))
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
  .input(type({ id: type('string').describe(''), 'decommission_at?': type('string') }))
  .output(CancellationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
