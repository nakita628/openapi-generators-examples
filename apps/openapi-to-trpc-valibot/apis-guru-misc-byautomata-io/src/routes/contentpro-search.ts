import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSearchRouter = t.router({
  getContentproSearch: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
