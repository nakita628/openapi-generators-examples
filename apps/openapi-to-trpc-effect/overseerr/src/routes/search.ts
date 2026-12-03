import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CompanySchema,
  KeywordSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(
            Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['christmas'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(KeywordSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchCompany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['Disney'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(CompanySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
