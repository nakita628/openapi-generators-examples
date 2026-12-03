import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutocompleteSearchSuggestionsSchema } from '../components'

export const getAutocompleteSuggestions = os
  .route({
    method: 'GET',
    path: '/autocomplete_suggestions',
    tags: ['Autocomplete'],
    summary: 'Get list of suggested terms and attributes similar to the search term',
    description: 'Lists the suggested terms and attributes similar to the search term.',
  })
  .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
  .output(AutocompleteSearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
