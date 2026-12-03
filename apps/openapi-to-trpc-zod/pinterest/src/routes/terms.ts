import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RelatedTermsSchema, TermsSuggestedResponseSchema } from '../components'

const t = initTRPC.create()

export const termsRouter = t.router({
  getTermsRelated: t.procedure
    .input(z.object({ terms: z.array(z.string()) }))
    .output(RelatedTermsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsSuggested: t.procedure
    .input(z.object({ term: z.string(), limit: z.int().min(1).max(10).default(4).exactOptional() }))
    .output(TermsSuggestedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
