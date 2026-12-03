import { os } from '@orpc/server'
import * as z from 'zod'
import { FacetsSchema } from '../components'

export const getFacetsFacets = os
  .route({
    method: 'GET',
    path: '/facets/{facets}',
    tags: ['Product List Page'],
    summary: 'Get list of the possible facets for a given query',
    description: 'Lists the possible facets for a given query',
    successDescription: 'List of facets for the given query.',
  })
  .input(
    z.object({
      facets: z.string().nullable().default('/'),
      query: z.string().exactOptional(),
      locale: z.string().nullable().exactOptional(),
      hideUnavailableItems: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(FacetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
