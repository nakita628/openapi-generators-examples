import { os } from '@orpc/server'
import * as v from 'valibot'
import { AutocompleteSearchSuggestionsSchema } from '../components'

export const getAutocompleteSuggestions = os
  .route({
    method: 'GET',
    path: '/autocomplete_suggestions',
    tags: ['Autocomplete'],
    summary: 'Get list of suggested terms and attributes similar to the search term',
    description: 'Lists the suggested terms and attributes similar to the search term.',
  })
  .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
  .output(AutocompleteSearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
