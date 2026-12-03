import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getEcosystemsEcosystemId: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}',
      tags: ['Ecosystem'],
      summary: 'Get ecosystem',
      description: 'Get ecosystem',
      successDescription: 'Ecosystems',
    })
    .input(v.object({ ecosystem_id: v.string() }))
    .output(GetEcosystemResponseSchema),
  getEcosystemsEcosystemIdCategories: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/categories',
      tags: ['Category'],
      summary: 'List categories',
      description: 'List categories',
      successDescription: 'Categories',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(GetCategoriesResponseSchema),
  getEcosystemsEcosystemIdCategoriesId: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/categories/{id}',
      tags: ['Category'],
      summary: 'Get category',
      description: 'Get category',
      successDescription: 'Category',
    })
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetCategoryResponseSchema),
  getEcosystemsEcosystemIdCategoriesIdListings: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/categories/{id}/listings',
      tags: ['Category'],
      summary: 'List category listings',
      description: 'List category listings',
      successDescription: 'Listings',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(GetListingsResponseSchema),
  getEcosystemsEcosystemIdCollections: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/collections',
      tags: ['Collection'],
      summary: 'List collections',
      description: 'List collections',
      successDescription: 'Collections',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(GetCollectionsResponseSchema),
  getEcosystemsEcosystemIdCollectionsId: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/collections/{id}',
      tags: ['Collection'],
      summary: 'Get collection',
      description: 'Get collection',
      successDescription: 'Collection',
    })
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetCollectionResponseSchema),
  getEcosystemsEcosystemIdCollectionsIdListings: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/collections/{id}/listings',
      tags: ['Collection'],
      summary: 'List collection listings',
      description: 'List collection listings',
      successDescription: 'Listings',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(GetListingsResponseSchema),
  getEcosystemsEcosystemIdListings: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/listings',
      tags: ['Listing'],
      summary: 'List listings',
      description: 'List listings',
      successDescription: 'Listings',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        external_id: v.optional(v.string()),
      }),
    )
    .output(GetListingsResponseSchema),
  getEcosystemsEcosystemIdListingsId: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/listings/{id}',
      tags: ['Listing'],
      summary: 'Get listing',
      description: 'Get listing',
      successDescription: 'Listing',
    })
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetListingResponseSchema),
  getEcosystemsEcosystemIdProducts: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/products',
      tags: ['Product'],
      summary: 'List products',
      description: 'List products',
      successDescription: 'Products',
    })
    .input(v.object({ ecosystem_id: v.string() }))
    .output(GetProductsResponseSchema),
  getEcosystemsEcosystemIdProductsId: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/products/{id}',
      tags: ['Product'],
      summary: 'Get product',
      description: 'Get product',
      successDescription: 'Product',
    })
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetProductResponseSchema),
  getEcosystemsEcosystemIdProductsIdListings: oc
    .route({
      method: 'GET',
      path: '/ecosystems/{ecosystem_id}/products/{id}/listings',
      tags: ['Product'],
      summary: 'List product listings',
      description: 'List product listings',
      successDescription: 'Listings',
    })
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(GetListingsResponseSchema),
}
