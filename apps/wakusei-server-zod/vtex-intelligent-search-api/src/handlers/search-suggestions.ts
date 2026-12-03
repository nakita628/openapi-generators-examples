import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchSuggestionsSchema } from '../components'

export const getSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/search_suggestions',
    tags: ['Product List Page'],
    summary: 'Get list of suggested terms similar to the search term',
    description: 'Lists suggested terms similar to the search term.',
  })
  .input(
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  )
  .output(SearchSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
