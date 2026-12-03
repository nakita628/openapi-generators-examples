import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  InfluxQLQuerySchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        body: z.xor([QuerySchema, InfluxQLQuerySchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAnalyze: t.procedure
    .input(QuerySchema)
    .output(AnalyzeQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAst: t.procedure
    .input(LanguageRequestSchema)
    .output(ASTResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuerySuggestions: t.procedure.output(FluxSuggestionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuerySuggestionsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(FluxSuggestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
