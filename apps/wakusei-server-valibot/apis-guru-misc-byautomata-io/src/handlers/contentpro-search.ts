import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      terms: v.pipe(
        v.looseObject({
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              ),
            ),
          ),
        }),
        v.check((input) => ['terms'].every((key) => key in input)),
      ),
    }),
  )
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
