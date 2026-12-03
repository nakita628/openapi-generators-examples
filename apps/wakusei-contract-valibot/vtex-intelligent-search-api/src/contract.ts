import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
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
      v.object({
        facets: v.optional(v.nullable(v.string()), '/'),
        query: v.optional(v.string()),
        locale: v.optional(v.nullable(v.string())),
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
    .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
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
      v.object({
        facets: v.optional(v.nullable(v.string()), '/'),
        query: v.optional(v.string()),
        locale: v.optional(v.nullable(v.string())),
        hideUnavailableItems: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        facets: v.optional(v.nullable(v.string()), '/'),
        query: v.optional(v.string()),
        simulationBehavior: v.optional(
          v.optional(v.nullable(v.picklist(['default', 'skip', 'only1P'])), 'default'),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        sort: v.optional(
          v.nullable(
            v.picklist([
              'price:desc',
              'price:asc',
              'orders:desc',
              'name:desc',
              'name:asc',
              'release:desc',
              'discount:desc',
            ]),
          ),
        ),
        locale: v.optional(v.nullable(v.string())),
        hideUnavailableItems: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
    .output(SearchSuggestionsSchema),
  getTopSearches: oc
    .route({
      method: 'GET',
      path: '/top_searches',
      tags: ['Autocomplete'],
      summary: 'Get list of the 10 most searched terms',
      description: 'Lists the 10 most searched terms.',
    })
    .input(v.object({ locale: v.optional(v.nullable(v.string())) }))
    .output(TopSearchesSchema),
}
