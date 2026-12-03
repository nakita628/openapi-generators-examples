import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const queryJsonRouter = t.router({
  getQueryJson: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        latitude: v.optional(v.string()),
        longitude: v.optional(v.string()),
        elevation: v.optional(v.pipe(v.number(), v.integer())),
        sw: v.optional(v.string()),
        query: v.optional(v.string()),
        filter: v.optional(v.string()),
        date_range: v.optional(v.string()),
        facets: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        sort: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(v.partial(v.object({ results: v.array(EventSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
