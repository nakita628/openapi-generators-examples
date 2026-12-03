import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      facets: type('string | null'),
      'query?': type('string'),
      'locale?': type('string | null'),
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(FacetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
