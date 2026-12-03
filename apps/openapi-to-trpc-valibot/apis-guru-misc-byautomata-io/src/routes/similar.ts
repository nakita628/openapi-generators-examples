import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

const t = initTRPC.create()

export const similarRouter = t.router({
  getSimilar: t.procedure
    .input(
      v.object({
        link: v.object({
          link: v.pipe(v.string(), v.description('Any company website. Ex. apple.com')),
        }),
        page: v.optional(
          v.pipe(
            v.looseObject({
              link: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
                  ),
                ),
              ),
            }),
            v.check((input) => ['page'].every((key) => key in input)),
          ),
          '0',
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          calls_per_month: v.string(),
          companies: v.array(SimilarCompanySchema),
          count_remaining: v.string(),
          input_company: InputCompanySchema,
          renewal_date: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
