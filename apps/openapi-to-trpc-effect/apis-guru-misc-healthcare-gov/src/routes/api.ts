import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiArticlesMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlogMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlossaryMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQuestionsMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatesMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTopicsMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
