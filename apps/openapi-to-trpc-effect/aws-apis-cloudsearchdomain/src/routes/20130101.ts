import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SearchResponseSchema,
  SuggestResponseSchema,
  UploadDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20130101Router = t.router({
  get20130101SearchFormatSdkPrettyTrueQ: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          facet: Schema.optionalKey(Schema.String),
          fq: Schema.optionalKey(Schema.String),
          highlight: Schema.optionalKey(Schema.String),
          partial: Schema.optionalKey(Schema.Boolean),
          q: Schema.String,
          'q.options': Schema.optionalKey(Schema.String),
          'q.parser': Schema.optionalKey(
            Schema.Literals(['simple', 'structured', 'lucene', 'dismax']),
          ),
          return: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stats: Schema.optionalKey(Schema.String),
          format: Schema.Literal('sdk'),
          pretty: Schema.Literal('true'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130101SuggestFormatSdkPrettyTrueQSuggester: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          suggester: Schema.String,
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.Literal('sdk'),
          pretty: Schema.Literal('true'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuggestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130101DocumentsBatchFormatSdkContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literal('sdk'),
          documents: Schema.String.annotate({
            description: 'A batch of documents formatted in JSON or HTML.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadDocumentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
