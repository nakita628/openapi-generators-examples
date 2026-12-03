import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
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
      type({
        facets: type('string | null'),
        'query?': type('string'),
        'locale?': type('string | null'),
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
    .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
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
      type({
        facets: type('string | null'),
        'query?': type('string'),
        'locale?': type('string | null'),
        'hideUnavailableItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        facets: type('string | null'),
        'query?': type('string'),
        'simulationBehavior?': type("'default' | 'skip' | 'only1P' | null"),
        'count?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'sort?': type(
          "'price:desc' | 'price:asc' | 'orders:desc' | 'name:desc' | 'name:asc' | 'release:desc' | 'discount:desc' | null",
        ),
        'locale?': type('string | null'),
        'hideUnavailableItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
    .output(SearchSuggestionsSchema),
  getTopSearches: oc
    .route({
      method: 'GET',
      path: '/top_searches',
      tags: ['Autocomplete'],
      summary: 'Get list of the 10 most searched terms',
      description: 'Lists the 10 most searched terms.',
    })
    .input(type({ 'locale?': type('string | null') }))
    .output(TopSearchesSchema),
}
