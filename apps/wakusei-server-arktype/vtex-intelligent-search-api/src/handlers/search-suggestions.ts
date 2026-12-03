import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchSuggestionsSchema } from '../components'

export const getSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/search_suggestions',
    tags: ['Product List Page'],
    summary: 'Get list of suggested terms similar to the search term',
    description: 'Lists suggested terms similar to the search term.',
  })
  .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
  .output(SearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
