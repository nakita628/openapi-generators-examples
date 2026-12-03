import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getAnalyze = os
  .route({
    method: 'GET',
    path: '/_analyze',
    tags: ['indices'],
    summary: 'Get tokens from text analysis',
    description:
      'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
  })
  .input(
    type({
      'index?': TypesIndexNameSchema,
      'analyzer?': type('string').describe(
        'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
      ),
      'attributes?': type('string[]').describe(
        'Array of token attributes used to filter the output of the `explain` parameter.',
      ),
      'char_filter?': type(TypesAnalysisCharFilterSchema)
        .array()
        .describe('Array of character filters used to preprocess characters before the tokenizer.'),
      'explain?': type('boolean').describe(
        'If `true`, the response includes token attributes and additional details.',
      ),
      'field?': TypesFieldSchema.describe(
        'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
      ),
      'filter?': type(TypesAnalysisTokenFilterSchema)
        .array()
        .describe('Array of token filters used to apply after the tokenizer.'),
      'normalizer?': type('string').describe(
        'Normalizer to use to convert text into a single token.',
      ),
      'text?': IndicesAnalyzeTextToAnalyzeSchema.describe(
        'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
      ),
      'tokenizer?': TypesAnalysisTokenizerSchema.describe(
        'Tokenizer to use to convert text into tokens.',
      ),
    }),
  )
  .output(
    type({
      'detail?': IndicesAnalyzeAnalyzeDetailSchema,
      'tokens?': type(IndicesAnalyzeAnalyzeTokenSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyze = os
  .route({
    method: 'POST',
    path: '/_analyze',
    tags: ['indices'],
    summary: 'Get tokens from text analysis',
    description:
      'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
  })
  .input(
    type({
      'index?': TypesIndexNameSchema,
      'analyzer?': type('string').describe(
        'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
      ),
      'attributes?': type('string[]').describe(
        'Array of token attributes used to filter the output of the `explain` parameter.',
      ),
      'char_filter?': type(TypesAnalysisCharFilterSchema)
        .array()
        .describe('Array of character filters used to preprocess characters before the tokenizer.'),
      'explain?': type('boolean').describe(
        'If `true`, the response includes token attributes and additional details.',
      ),
      'field?': TypesFieldSchema.describe(
        'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
      ),
      'filter?': type(TypesAnalysisTokenFilterSchema)
        .array()
        .describe('Array of token filters used to apply after the tokenizer.'),
      'normalizer?': type('string').describe(
        'Normalizer to use to convert text into a single token.',
      ),
      'text?': IndicesAnalyzeTextToAnalyzeSchema.describe(
        'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
      ),
      'tokenizer?': TypesAnalysisTokenizerSchema.describe(
        'Tokenizer to use to convert text into tokens.',
      ),
    }),
  )
  .output(
    type({
      'detail?': IndicesAnalyzeAnalyzeDetailSchema,
      'tokens?': type(IndicesAnalyzeAnalyzeTokenSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
