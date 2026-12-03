import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchemasSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['nano banana'] })),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(SchemasSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
