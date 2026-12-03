import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PackageSearchResultSchema, SearchResultSchema } from './components'

export const contract = {
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'Searches through source code',
      description:
        'Performs a search through the full Debian Code Search corpus, blocking until all results are available (might take a few seconds depending on the search query).\n\nSearch results are ordered by their ranking (best results come first).',
      successDescription: 'All search results',
    })
    .input(
      v.object({
        query: v.string(),
        match_mode: v.optional(v.optional(v.picklist(['literal', 'regexp']), 'regexp')),
      }),
    )
    .output(v.array(SearchResultSchema)),
  getSearchperpackage: oc
    .route({
      method: 'GET',
      path: '/searchperpackage',
      tags: ['search'],
      summary: 'Like /search, but aggregates per package',
      description:
        'The search results are currently sorted arbitrarily, but we intend to sort them by ranking eventually: https://github.com/Debian/dcs/blob/51338e934eb7ee18d00c5c18531c0790a83cb698/cmd/dcs-web/querymanager.go#L719',
      successDescription: 'All search results',
    })
    .input(
      v.object({
        query: v.string(),
        match_mode: v.optional(v.optional(v.picklist(['literal', 'regexp']), 'regexp')),
      }),
    )
    .output(v.array(PackageSearchResultSchema)),
}
