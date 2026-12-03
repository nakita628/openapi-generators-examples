import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      terms: z
        .looseObject({
          link: z
            .string()
            .meta({
              description:
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            })
            .exactOptional(),
        })
        .refine((val) => ['terms'].every((key) => key in val)),
    }),
  )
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
