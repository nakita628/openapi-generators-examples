import { os } from '@orpc/server'
import * as z from 'zod'
import { AutocompleteSearchSuggestionsSchema } from '../components'

export const getAutocompleteSuggestions = os
  .route({
    method: 'GET',
    path: '/autocomplete_suggestions',
    tags: ['Autocomplete'],
    summary: 'Get list of suggested terms and attributes similar to the search term',
    description: 'Lists the suggested terms and attributes similar to the search term.',
  })
  .input(
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  )
  .output(AutocompleteSearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
