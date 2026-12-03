import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const qodRouter = t.router({
  getQod: t.procedure
    .input(v.object({ category: v.optional(v.string()), language: v.optional(v.string(), 'en') }))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodCategories: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
