import { os } from '@orpc/server'
import { type } from 'arktype'
import { SimilarCompanySearchSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'Send search terms to receive the most relevant companies along with text snippets.',
    successDescription: 'A successful operation',
  })
  .input(
    type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  )
  .output(
    type({
      'calls_per_month?': 'string',
      'companies?': type(SimilarCompanySearchSchema).array(),
      'count_remaining?': 'string',
      'renewal_date?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
