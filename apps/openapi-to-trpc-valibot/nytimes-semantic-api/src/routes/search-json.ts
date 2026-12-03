import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConceptRelationSchema } from '../components'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(
      v.object({
        query: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer()), 10),
        fields: v.optional(
          v.picklist([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ]),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ConceptRelationSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
