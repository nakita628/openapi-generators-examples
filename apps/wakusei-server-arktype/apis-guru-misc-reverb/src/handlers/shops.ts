import { os } from '@orpc/server'
import { type } from 'arktype'

export const getShopsIdStorefronts = os
  .route({
    method: 'GET',
    path: '/shops/{id}/storefronts',
    tags: ['shops'],
    summary: 'Get storefront details on a shop.',
    description: 'Get storefront details on a shop.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsShopIdShippingProfiles = os
  .route({
    method: 'GET',
    path: '/shops/{shop_id}/shipping_profiles',
    tags: ['shops'],
    summary: 'List of shipping profiles for your shop',
    description: 'List of shipping profiles for your shop',
  })
  .input(type({ shop_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlug = os
  .route({
    method: 'GET',
    path: '/shops/{slug}',
    tags: ['shops'],
    summary: 'Get details on a shop.',
    description: 'Get details on a shop.',
  })
  .input(
    type({
      slug: type('string'),
      'include_listing_count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedback = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback',
    tags: ['shops'],
    summary: "Get seller's feedback",
    description: "Get seller's feedback",
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedbackBuyer = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback/buyer',
    tags: ['shops'],
    summary: "Get seller's feedback as a buyer",
    description: "Get seller's feedback as a buyer",
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedbackSeller = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback/seller',
    tags: ['shops'],
    summary: "Get seller's feedback as a seller",
    description: "Get seller's feedback as a seller",
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
