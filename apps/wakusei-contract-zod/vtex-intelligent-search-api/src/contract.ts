import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AutocompleteSearchSuggestionsSchema,
  BannersSchema,
  CorrectionSchema,
  FacetsSchema,
  ProductSearchSchema,
  SearchSuggestionsSchema,
  TopSearchesSchema,
} from './components'

export const contract = {
  getAutocompleteSuggestions: oc
    .route({
      method: 'GET',
      path: '/autocomplete_suggestions',
      tags: ['Autocomplete'],
      summary: 'Get list of suggested terms and attributes similar to the search term',
      description: 'Lists the suggested terms and attributes similar to the search term.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(AutocompleteSearchSuggestionsSchema),
  getBannersFacets: oc
    .route({
      method: 'GET',
      path: '/banners/{facets}',
      tags: ['Product List Page'],
      summary: 'Get list of banners registered for query',
      description:
        'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
    })
    .input(
      z.object({
        facets: z.string().nullable().default('/'),
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(BannersSchema),
  getCorrectionSearch: oc
    .route({
      method: 'GET',
      path: '/correction_search',
      tags: ['Product List Page'],
      summary: 'Get attempt of correction of a misspelled term',
      description: 'Tries to correct a misspelled term from the search.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(CorrectionSchema),
  getFacetsFacets: oc
    .route({
      method: 'GET',
      path: '/facets/{facets}',
      tags: ['Product List Page'],
      summary: 'Get list of the possible facets for a given query',
      description: 'Lists the possible facets for a given query',
      successDescription: 'List of facets for the given query.',
    })
    .input(
      z.object({
        facets: z.string().nullable().default('/'),
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
        hideUnavailableItems: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(FacetsSchema),
  getProductSearchFacets: oc
    .route({
      method: 'GET',
      path: '/product_search/{facets}',
      tags: ['Product List Page'],
      summary: 'Get list of products for a query',
      description: 'Lists the products for a given query.',
      successDescription: 'List of products for the given query.',
    })
    .input(
      z.object({
        facets: z.string().nullable().default('/'),
        query: z.string().exactOptional(),
        simulationBehavior: z
          .enum(['default', 'skip', 'only1P'])
          .nullable()
          .default('default')
          .exactOptional(),
        count: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .default(24),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .default(1),
          )
          .exactOptional(),
        sort: z
          .enum([
            'price:desc',
            'price:asc',
            'orders:desc',
            'name:desc',
            'name:asc',
            'release:desc',
            'discount:desc',
          ])
          .nullable()
          .exactOptional(),
        locale: z.string().nullable().exactOptional(),
        hideUnavailableItems: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(ProductSearchSchema),
  getSearchSuggestions: oc
    .route({
      method: 'GET',
      path: '/search_suggestions',
      tags: ['Product List Page'],
      summary: 'Get list of suggested terms similar to the search term',
      description: 'Lists suggested terms similar to the search term.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(SearchSuggestionsSchema),
  getTopSearches: oc
    .route({
      method: 'GET',
      path: '/top_searches',
      tags: ['Autocomplete'],
      summary: 'Get list of the 10 most searched terms',
      description: 'Lists the 10 most searched terms.',
    })
    .input(z.object({ locale: z.string().nullable().exactOptional() }))
    .output(TopSearchesSchema),
}
