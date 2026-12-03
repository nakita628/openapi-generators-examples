import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SimilarCompanySearchSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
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
        page: v.optional(
          v.pipe(
            v.looseObject({
              link: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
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
          companies: v.array(SimilarCompanySearchSchema),
          count_remaining: v.string(),
          renewal_date: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
