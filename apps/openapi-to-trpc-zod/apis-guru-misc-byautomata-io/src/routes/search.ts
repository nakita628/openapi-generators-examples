import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SimilarCompanySearchSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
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
        page: z
          .looseObject({
            link: z
              .string()
              .meta({
                description:
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              })
              .exactOptional(),
          })
          .refine((val) => ['page'].every((key) => key in val))
          .default('0')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        calls_per_month: z.string().exactOptional(),
        companies: z.array(SimilarCompanySearchSchema).exactOptional(),
        count_remaining: z.string().exactOptional(),
        renewal_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
