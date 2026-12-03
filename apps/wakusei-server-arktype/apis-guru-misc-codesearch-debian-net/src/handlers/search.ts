import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchResultSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'Searches through source code',
    description:
      'Performs a search through the full Debian Code Search corpus, blocking until all results are available (might take a few seconds depending on the search query).\n\nSearch results are ordered by their ranking (best results come first).',
    successDescription: 'All search results',
  })
  .input(type({ query: type('string'), 'match_mode?': type("'literal' | 'regexp'") }))
  .output(type(SearchResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
