import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonFieldSchema,
  CommonStringOrStringArraySchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
} from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  getAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the index to scope the operation.',
            }),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Schema.optionalKey(CommonFieldSchema),
          filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Schema.optionalKey(CommonAnalysisTokenizerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(IndicesAnalyzeAnalyzeDetailSchema),
          tokens: Schema.optionalKey(Schema.Array(IndicesAnalyzeAnalyzeTokenSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the index to scope the operation.',
            }),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Schema.optionalKey(CommonFieldSchema),
          filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Schema.optionalKey(CommonAnalysisTokenizerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(IndicesAnalyzeAnalyzeDetailSchema),
          tokens: Schema.optionalKey(Schema.Array(IndicesAnalyzeAnalyzeTokenSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
