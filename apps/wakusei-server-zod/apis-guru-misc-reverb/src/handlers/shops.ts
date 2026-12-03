import { os } from '@orpc/server'
import * as z from 'zod'

export const getShopsIdStorefronts = os
  .route({
    method: 'GET',
    path: '/shops/{id}/storefronts',
    tags: ['shops'],
    summary: 'Get storefront details on a shop.',
    description: 'Get storefront details on a shop.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsShopIdShippingProfiles = os
  .route({
    method: 'GET',
    path: '/shops/{shop_id}/shipping_profiles',
    tags: ['shops'],
    summary: 'List of shipping profiles for your shop',
    description: 'List of shipping profiles for your shop',
  })
  .input(z.object({ shop_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlug = os
  .route({
    method: 'GET',
    path: '/shops/{slug}',
    tags: ['shops'],
    summary: 'Get details on a shop.',
    description: 'Get details on a shop.',
  })
  .input(z.object({ slug: z.string(), include_listing_count: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedback = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback',
    tags: ['shops'],
    summary: "Get seller's feedback",
    description: "Get seller's feedback",
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedbackBuyer = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback/buyer',
    tags: ['shops'],
    summary: "Get seller's feedback as a buyer",
    description: "Get seller's feedback as a buyer",
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShopsSlugFeedbackSeller = os
  .route({
    method: 'GET',
    path: '/shops/{slug}/feedback/seller',
    tags: ['shops'],
    summary: "Get seller's feedback as a seller",
    description: "Get seller's feedback as a seller",
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
