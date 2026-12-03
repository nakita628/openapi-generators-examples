import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSimilarTextRouter = t.router({
  postContentproSimilarText: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
