import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        term: v.string(),
        include: v.optional(v.array(v.picklist(['tv', 'movies', 'people', 'other']))),
        group: v.optional(v.boolean()),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
          20,
        ),
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
