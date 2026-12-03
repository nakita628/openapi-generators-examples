import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $search: z.string().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appliesTo',
                  'capabilityStatus',
                  'consumedUnits',
                  'prepaidUnits',
                  'servicePlans',
                  'skuId',
                  'skuPartNumber',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      'subscribedSku-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appliesTo',
                  'capabilityStatus',
                  'consumedUnits',
                  'prepaidUnits',
                  'servicePlans',
                  'skuId',
                  'skuPartNumber',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'subscribedSku-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscribedSkusSubscribedSkuId = os
  .route({
    method: 'PATCH',
    path: '/subscribedSkus/{subscribedSku-id}',
    tags: ['subscribedSkus.subscribedSku'],
    summary: 'Update entity in subscribedSkus',
  })
  .input(z.object({ 'subscribedSku-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
