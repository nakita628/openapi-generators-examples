import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ text: v.pipe(v.string(), v.description('Any piece of text')) }))
  .output(
    v.partial(
      v.object({
        calls_per_month: v.string(),
        count_remaining: v.string(),
        data: v.array(
          v.partial(
            v.object({
              article: ArticleSchema,
              company: ContentProCompanySchema,
              snippets: ContentProSnippetsSchema,
            }),
          ),
        ),
        renewal_date: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
