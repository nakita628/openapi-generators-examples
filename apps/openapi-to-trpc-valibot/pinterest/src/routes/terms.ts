import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RelatedTermsSchema, TermsSuggestedResponseSchema } from '../components'

const t = initTRPC.create()

export const termsRouter = t.router({
  getTermsRelated: t.procedure
    .input(v.object({ terms: v.array(v.string()) }))
    .output(RelatedTermsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsSuggested: t.procedure
    .input(
      v.object({
        term: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 4),
      }),
    )
    .output(TermsSuggestedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
