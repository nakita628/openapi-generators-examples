import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

export const getContentproSearch = os
  .route({
    method: 'GET',
    path: '/contentpro-search',
    tags: ['contentpro-search'],
    summary: 'Send search terms to receive the most relevant articles and companies.',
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
    }),
  )
  .output(
    type({
      'calls_per_month?': 'string',
      'count_remaining?': 'string',
      'data?': type(
        type({
          'article?': ArticleSchema,
          'company?': ContentProCompanySchema,
          'snippets?': ContentProSnippetsSchema,
        }),
      ).array(),
      'renewal_date?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
