import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphSubscribedSkuSchema } from '../components'

export const getSubscribedSkus = os
  .route({
    method: 'GET',
    path: '/subscribedSkus',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'List subscribedSkus',
    description:
      'Get the list of commercial subscriptions that an organization has acquired. For the mapping of license names as displayed on the Azure portal or the Microsoft 365 admin center against their Microsoft Graph **skuId** and **skuPartNumber** properties, see Product names and service plan identifiers for licensing.',
  })
  .input(
    type({
      '$search?': type('string'),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'appliesTo' | 'appliesTo desc' | 'capabilityStatus' | 'capabilityStatus desc' | 'consumedUnits' | 'consumedUnits desc' | 'prepaidUnits' | 'prepaidUnits desc' | 'servicePlans' | 'servicePlans desc' | 'skuId' | 'skuId desc' | 'skuPartNumber' | 'skuPartNumber desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'appliesTo' | 'capabilityStatus' | 'consumedUnits' | 'prepaidUnits' | 'servicePlans' | 'skuId' | 'skuPartNumber'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscribedSkus = os
  .route({
    method: 'POST',
    path: '/subscribedSkus',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Add new entity to subscribedSkus',
    successStatus: 201,
  })
  .input(MicrosoftGraphSubscribedSkuSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscribedSkusSubscribedSkuId = os
  .route({
    method: 'GET',
    path: '/subscribedSkus/{subscribedSku-id}',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Get subscribedSku',
    description: 'Get a specific commercial subscription that an organization has acquired.',
  })
  .input(
    type({
      'subscribedSku-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'appliesTo' | 'capabilityStatus' | 'consumedUnits' | 'prepaidUnits' | 'servicePlans' | 'skuId' | 'skuPartNumber'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscribedSkusSubscribedSkuId = os
  .route({
    method: 'DELETE',
    path: '/subscribedSkus/{subscribedSku-id}',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Delete entity from subscribedSkus',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'subscribedSku-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscribedSkusSubscribedSkuId = os
  .route({
    method: 'PATCH',
    path: '/subscribedSkus/{subscribedSku-id}',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Update entity in subscribedSkus',
  })
  .input(type({ 'subscribedSku-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
