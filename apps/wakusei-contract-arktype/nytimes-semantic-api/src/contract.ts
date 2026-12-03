import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConceptRelationSchema, ConceptSchema } from './components'

export const contract = {
  getNameConceptTypeSpecificConceptJson: oc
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
    ),
  getSearchJson: oc
    .route({ method: 'GET', path: '/search.json', successDescription: 'An array of Concepts' })
    .input(
      type({
        query: type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type(
          "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
        ),
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ConceptRelationSchema).array(),
        'status?': 'string',
      }),
    ),
}
