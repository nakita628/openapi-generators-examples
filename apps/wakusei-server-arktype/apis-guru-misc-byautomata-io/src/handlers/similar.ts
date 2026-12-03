import { os } from '@orpc/server'
import { type } from 'arktype'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

export const getSimilar = os
  .route({
    method: 'GET',
    path: '/similar',
    tags: ['similar'],
    summary: 'Send a company website to receive a list of companies related to them.',
    successDescription: 'A successful operation',
  })
  .input(
    type({
      link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  )
  .output(
    type({
      'calls_per_month?': 'string',
      'companies?': type(SimilarCompanySchema).array(),
      'count_remaining?': 'string',
      'input_company?': InputCompanySchema,
      'renewal_date?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
