import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ text: z.string().meta({ description: 'Any piece of text' }) }))
  .output(
    z.object({
      calls_per_month: z.string().exactOptional(),
      count_remaining: z.string().exactOptional(),
      data: z
        .array(
          z.object({
            article: ArticleSchema.exactOptional(),
            company: ContentProCompanySchema.exactOptional(),
            snippets: ContentProSnippetsSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      renewal_date: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
