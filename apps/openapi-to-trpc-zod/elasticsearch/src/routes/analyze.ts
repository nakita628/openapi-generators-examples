import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesFieldSchema,
  TypesIndexNameSchema,
} from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  getAnalyze: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyze: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
