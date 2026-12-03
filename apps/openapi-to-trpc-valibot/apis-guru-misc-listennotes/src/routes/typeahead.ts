import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypeaheadResponseSchema } from '../components'

const t = initTRPC.create()

export const typeaheadRouter = t.router({
  getTypeahead: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
        show_podcasts: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [1] }),
        ),
        show_genres: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [1] }),
        ),
        safe_mode: v.pipe(
          v.optional(v.union([v.literal(0), v.literal(1)]), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(TypeaheadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
