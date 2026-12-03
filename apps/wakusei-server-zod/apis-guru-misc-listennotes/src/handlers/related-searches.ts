import { os } from '@orpc/server'
import * as z from 'zod'
import { RelatedSearchesResponseSchema } from '../components'

export const getRelatedSearches = os
  .route({
    method: 'GET',
    path: '/related_searches',
    tags: ['Search API'],
    summary: 'Fetch related search terms',
    description:
      'Suggest related search terms. The results are more comprehensive than from `GET /typeahead`. This endpoint is available only in the PRO/ENTERPRISE plan.',
  })
  .input(z.object({ q: z.string().meta({ examples: ['evergrande'] }) }))
  .output(RelatedSearchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
