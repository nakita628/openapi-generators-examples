import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConceptSchema } from '../components'

export const getNameConceptTypeSpecificConceptJson = os
  .route({
    method: 'GET',
    path: '/name/{concept-type}/{specific-concept}.json',
    successDescription: 'An array of Concepts',
  })
  .input(
    v.object({
      'concept-type': v.picklist(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
      'specific-concept': v.string(),
      fields: v.optional(
        v.picklist([
          'all',
          'pages',
          'ticker_symbol',
          'links',
          'taxonomy',
          'combinations',
          'geocodes',
          'article_list',
          'scope_notes',
          'search_api_query',
        ]),
      ),
      query: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        copyright: v.string(),
        num_results: v.pipe(v.number(), v.integer()),
        results: v.array(ConceptSchema),
        status: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
