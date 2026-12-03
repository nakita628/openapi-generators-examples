import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      index: v.optional(
        v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      analyzer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          ),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of token attributes used to filter the output of the `explain` parameter.',
          ),
        ),
      ),
      char_filter: v.optional(
        v.pipe(
          v.array(CommonAnalysisCharFilterSchema),
          v.description(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
      ),
      field: v.optional(CommonFieldSchema),
      filter: v.optional(
        v.pipe(
          v.array(CommonAnalysisTokenFilterSchema),
          v.description('Array of token filters used to apply after the tokenizer.'),
        ),
      ),
      normalizer: v.optional(
        v.pipe(v.string(), v.description('Normalizer to use to convert text into a single token.')),
      ),
      text: v.optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: v.optional(CommonAnalysisTokenizerSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema,
        tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
      }),
    ),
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
    v.object({
      index: v.optional(
        v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      analyzer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          ),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of token attributes used to filter the output of the `explain` parameter.',
          ),
        ),
      ),
      char_filter: v.optional(
        v.pipe(
          v.array(CommonAnalysisCharFilterSchema),
          v.description(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
      ),
      field: v.optional(CommonFieldSchema),
      filter: v.optional(
        v.pipe(
          v.array(CommonAnalysisTokenFilterSchema),
          v.description('Array of token filters used to apply after the tokenizer.'),
        ),
      ),
      normalizer: v.optional(
        v.pipe(v.string(), v.description('Normalizer to use to convert text into a single token.')),
      ),
      text: v.optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: v.optional(CommonAnalysisTokenizerSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema,
        tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
