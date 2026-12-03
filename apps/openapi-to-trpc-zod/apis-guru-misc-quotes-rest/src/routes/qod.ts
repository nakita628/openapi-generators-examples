import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const qodRouter = t.router({
  getQod: t.procedure
    .input(
      z.object({
        category: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodCategories: t.procedure
    .input(
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
