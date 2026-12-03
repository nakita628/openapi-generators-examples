import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      query: v.string(),
      match_mode: v.optional(v.optional(v.picklist(['literal', 'regexp']), 'regexp')),
    }),
  )
  .output(v.array(SearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
