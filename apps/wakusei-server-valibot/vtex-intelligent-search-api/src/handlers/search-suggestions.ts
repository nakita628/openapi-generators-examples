import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchSuggestionsSchema } from '../components'

export const getSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/search_suggestions',
    tags: ['Product List Page'],
    summary: 'Get list of suggested terms similar to the search term',
    description: 'Lists suggested terms similar to the search term.',
  })
  .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
  .output(SearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
