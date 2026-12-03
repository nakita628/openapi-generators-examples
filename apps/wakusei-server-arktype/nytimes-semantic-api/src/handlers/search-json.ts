import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConceptRelationSchema } from '../components'

export const getSearchJson = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
