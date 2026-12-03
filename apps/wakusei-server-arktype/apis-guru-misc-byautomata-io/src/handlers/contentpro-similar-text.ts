import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

export const postContentproSimilarText = os
  .route({
    method: 'POST',
    path: '/contentpro-similar-text',
    tags: ['contentpro-similar-text'],
    summary:
      'The /contentpro-similar-text endpoint accepts and arbitrary piece of text and returns similar articles and blogs written by companies.',
    successDescription: 'A successful operation',
  })
  .input(type({ text: type('string').describe('Any piece of text') }))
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
