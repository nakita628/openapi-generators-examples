import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ ecosystem_id: type('string') }))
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
      type({
        ecosystem_id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
    .input(type({ ecosystem_id: type('string'), id: type('string') }))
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
      type({
        ecosystem_id: type('string'),
        id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
      type({
        ecosystem_id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
    .input(type({ ecosystem_id: type('string'), id: type('string') }))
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
      type({
        ecosystem_id: type('string'),
        id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
      type({
        ecosystem_id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'external_id?': type('string'),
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
    .input(type({ ecosystem_id: type('string'), id: type('string') }))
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
    .input(type({ ecosystem_id: type('string') }))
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
    .input(type({ ecosystem_id: type('string'), id: type('string') }))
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
      type({
        ecosystem_id: type('string'),
        id: type('string'),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    )
    .output(GetListingsResponseSchema),
}
