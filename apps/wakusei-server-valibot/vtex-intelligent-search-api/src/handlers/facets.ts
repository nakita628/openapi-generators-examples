import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      facets: v.optional(v.nullable(v.string()), '/'),
      query: v.optional(v.string()),
      locale: v.optional(v.nullable(v.string())),
      hideUnavailableItems: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(FacetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
