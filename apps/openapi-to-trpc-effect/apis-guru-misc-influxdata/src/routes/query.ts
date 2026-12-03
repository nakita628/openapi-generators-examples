import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          body: Schema.Union([QuerySchema, InfluxQLQuerySchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(QuerySchema))
    .output(Schema.toStandardSchemaV1(AnalyzeQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAst: t.procedure
    .input(Schema.toStandardSchemaV1(LanguageRequestSchema))
    .output(Schema.toStandardSchemaV1(ASTResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuerySuggestions: t.procedure
    .output(Schema.toStandardSchemaV1(FluxSuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuerySuggestionsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(FluxSuggestionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
