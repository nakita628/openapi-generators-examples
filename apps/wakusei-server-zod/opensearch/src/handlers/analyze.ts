import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getAnalyze = os
  .route({
    method: 'GET',
    path: '/_analyze',
    description:
      'Performs the analysis process on a text and return the tokens breakdown of the text.',
  })
  .input(
    z.object({
      index: z
        .string()
        .meta({ description: 'The name of the index to scope the operation.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      analyzer: z
        .string()
        .meta({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
        .array(CommonAnalysisCharFilterSchema)
        .meta({
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        })
        .exactOptional(),
      explain: z
        .boolean()
        .meta({
          description: 'If `true`, the response includes token attributes and additional details.',
        })
        .exactOptional(),
      field: CommonFieldSchema.exactOptional(),
      filter: z
        .array(CommonAnalysisTokenFilterSchema)
        .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
        .exactOptional(),
      normalizer: z
        .string()
        .meta({ description: 'Normalizer to use to convert text into a single token.' })
        .exactOptional(),
      text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
      tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
      tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyze = os
  .route({
    method: 'POST',
    path: '/_analyze',
    description:
      'Performs the analysis process on a text and return the tokens breakdown of the text.',
  })
  .input(
    z.object({
      index: z
        .string()
        .meta({ description: 'The name of the index to scope the operation.' })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      analyzer: z
        .string()
        .meta({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
        .array(CommonAnalysisCharFilterSchema)
        .meta({
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        })
        .exactOptional(),
      explain: z
        .boolean()
        .meta({
          description: 'If `true`, the response includes token attributes and additional details.',
        })
        .exactOptional(),
      field: CommonFieldSchema.exactOptional(),
      filter: z
        .array(CommonAnalysisTokenFilterSchema)
        .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
        .exactOptional(),
      normalizer: z
        .string()
        .meta({ description: 'Normalizer to use to convert text into a single token.' })
        .exactOptional(),
      text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
      tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
      tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
