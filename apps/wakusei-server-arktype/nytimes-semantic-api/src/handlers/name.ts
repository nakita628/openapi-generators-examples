import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConceptSchema } from '../components'

export const getNameConceptTypeSpecificConceptJson = os
  .route({
    method: 'GET',
    path: '/name/{concept-type}/{specific-concept}.json',
    successDescription: 'An array of Concepts',
  })
  .input(
    type({
      'concept-type': type("'nytd_geo' | 'nytd_per' | 'nytd_org' | 'nytd_des'"),
      'specific-concept': type('string'),
      'fields?': type(
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
      ),
      query: type('string'),
    }),
  )
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ConceptSchema).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
