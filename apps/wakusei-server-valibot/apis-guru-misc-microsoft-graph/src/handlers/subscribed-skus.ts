import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $search: v.optional(v.string()),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'appliesTo',
              'appliesTo desc',
              'capabilityStatus',
              'capabilityStatus desc',
              'consumedUnits',
              'consumedUnits desc',
              'prepaidUnits',
              'prepaidUnits desc',
              'servicePlans',
              'servicePlans desc',
              'skuId',
              'skuId desc',
              'skuPartNumber',
              'skuPartNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'appliesTo',
              'capabilityStatus',
              'consumedUnits',
              'prepaidUnits',
              'servicePlans',
              'skuId',
              'skuPartNumber',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    v.object({
      'subscribedSku-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'appliesTo',
              'capabilityStatus',
              'consumedUnits',
              'prepaidUnits',
              'servicePlans',
              'skuId',
              'skuPartNumber',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'subscribedSku-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscribedSkusSubscribedSkuId = os
  .route({
    method: 'PATCH',
    path: '/subscribedSkus/{subscribedSku-id}',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Update entity in subscribedSkus',
  })
  .input(v.object({ 'subscribedSku-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
