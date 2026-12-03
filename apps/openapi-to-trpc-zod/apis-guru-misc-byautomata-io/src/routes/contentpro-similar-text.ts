import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSimilarTextRouter = t.router({
  postContentproSimilarText: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
