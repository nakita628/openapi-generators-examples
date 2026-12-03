import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSearchRouter = t.router({
  getContentproSearch: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
