import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetCategoriesResponseSchema,
  GetCategoryResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionsResponseSchema,
  GetEcosystemResponseSchema,
  GetListingResponseSchema,
  GetListingsResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
} from '../components'

export const getEcosystemsEcosystemId = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}',
    tags: ['Ecosystem'],
    summary: 'Get ecosystem',
    description: 'Get ecosystem',
    successDescription: 'Ecosystems',
  })
  .input(z.object({ ecosystem_id: z.string() }))
  .output(GetEcosystemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCategories = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/categories',
    tags: ['Category'],
    summary: 'List categories',
    description: 'List categories',
    successDescription: 'Categories',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(GetCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCategoriesId = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/categories/{id}',
    tags: ['Category'],
    summary: 'Get category',
    description: 'Get category',
    successDescription: 'Category',
  })
  .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
  .output(GetCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCategoriesIdListings = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/categories/{id}/listings',
    tags: ['Category'],
    summary: 'List category listings',
    description: 'List category listings',
    successDescription: 'Listings',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(GetListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCollections = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/collections',
    tags: ['Collection'],
    summary: 'List collections',
    description: 'List collections',
    successDescription: 'Collections',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(GetCollectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCollectionsId = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/collections/{id}',
    tags: ['Collection'],
    summary: 'Get collection',
    description: 'Get collection',
    successDescription: 'Collection',
  })
  .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
  .output(GetCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdCollectionsIdListings = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/collections/{id}/listings',
    tags: ['Collection'],
    summary: 'List collection listings',
    description: 'List collection listings',
    successDescription: 'Listings',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(GetListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdListings = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/listings',
    tags: ['Listing'],
    summary: 'List listings',
    description: 'List listings',
    successDescription: 'Listings',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
      external_id: z.string().exactOptional(),
    }),
  )
  .output(GetListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdListingsId = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/listings/{id}',
    tags: ['Listing'],
    summary: 'Get listing',
    description: 'Get listing',
    successDescription: 'Listing',
  })
  .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
  .output(GetListingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdProducts = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/products',
    tags: ['Product'],
    summary: 'List products',
    description: 'List products',
    successDescription: 'Products',
  })
  .input(z.object({ ecosystem_id: z.string() }))
  .output(GetProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdProductsId = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/products/{id}',
    tags: ['Product'],
    summary: 'Get product',
    description: 'Get product',
    successDescription: 'Product',
  })
  .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
  .output(GetProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcosystemsEcosystemIdProductsIdListings = os
  .route({
    method: 'GET',
    path: '/ecosystems/{ecosystem_id}/products/{id}/listings',
    tags: ['Product'],
    summary: 'List product listings',
    description: 'List product listings',
    successDescription: 'Listings',
  })
  .input(
    z.object({
      ecosystem_id: z.string(),
      id: z.string(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(GetListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
