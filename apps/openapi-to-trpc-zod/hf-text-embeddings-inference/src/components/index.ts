import * as z from 'zod'

export const ClassifierModelSchema = z.object({
  id2label: z.record(z.string(), z.string()).meta({ examples: [{ '0': 'LABEL' }] }),
  label2id: z.record(z.string(), z.int().min(0)).meta({ examples: [{ LABEL: 0 }] }),
})

export type ClassifierModelSchema = z.infer<typeof ClassifierModelSchema>

export const InputIdsSchema = z.xor([z.array(z.int32().min(0)), z.array(z.array(z.int32().min(0)))])

export type InputIdsSchema = z.infer<typeof InputIdsSchema>

export const DecodeRequestSchema = z.object({
  ids: InputIdsSchema,
  skip_special_tokens: z
    .boolean()
    .default(true)
    .meta({ examples: ['true'] })
    .exactOptional(),
})

export type DecodeRequestSchema = z.infer<typeof DecodeRequestSchema>

export const DecodeResponseSchema = z.array(z.string()).meta({ examples: [['test']] })

export type DecodeResponseSchema = z.infer<typeof DecodeResponseSchema>

export const InputTypeSchema = z.xor([z.string(), z.array(z.int32().min(0))])

export type InputTypeSchema = z.infer<typeof InputTypeSchema>

export const InputSchema = z.xor([InputTypeSchema, z.array(InputTypeSchema)])

export type InputSchema = z.infer<typeof InputSchema>

export const TruncationDirectionSchema = z.enum(['Left', 'Right'])

export type TruncationDirectionSchema = z.infer<typeof TruncationDirectionSchema>

export const EmbedAllRequestSchema = z.object({
  inputs: InputSchema,
  prompt_name: z
    .string()
    .nullable()
    .default('null')
    .meta({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      examples: ['null'],
    })
    .exactOptional(),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type EmbedAllRequestSchema = z.infer<typeof EmbedAllRequestSchema>

export const EmbedAllResponseSchema = z
  .array(z.array(z.array(z.float32())))
  .meta({ examples: [[[[0, 1, 2]]]] })

export type EmbedAllResponseSchema = z.infer<typeof EmbedAllResponseSchema>

export const EmbedRequestSchema = z.object({
  dimensions: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
      examples: ['null'],
    })
    .exactOptional(),
  inputs: InputSchema,
  normalize: z
    .boolean()
    .default(true)
    .meta({ examples: ['true'] })
    .exactOptional(),
  prompt_name: z
    .string()
    .nullable()
    .default('null')
    .meta({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      examples: ['null'],
    })
    .exactOptional(),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type EmbedRequestSchema = z.infer<typeof EmbedRequestSchema>

export const EmbedResponseSchema = z.array(z.array(z.float32())).meta({ examples: [[[0, 1, 2]]] })

export type EmbedResponseSchema = z.infer<typeof EmbedResponseSchema>

export const EmbedSparseRequestSchema = z.object({
  inputs: InputSchema,
  prompt_name: z
    .string()
    .nullable()
    .default('null')
    .meta({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      examples: ['null'],
    })
    .exactOptional(),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type EmbedSparseRequestSchema = z.infer<typeof EmbedSparseRequestSchema>

export const SparseValueSchema = z.object({ index: z.int().min(0), value: z.float32() })

export type SparseValueSchema = z.infer<typeof SparseValueSchema>

export const EmbedSparseResponseSchema = z.array(z.array(SparseValueSchema))

export type EmbedSparseResponseSchema = z.infer<typeof EmbedSparseResponseSchema>

export const EmbeddingSchema = z.xor([z.array(z.float32()), z.string()])

export type EmbeddingSchema = z.infer<typeof EmbeddingSchema>

export const EmbeddingModelSchema = z.object({ pooling: z.string().meta({ examples: ['cls'] }) })

export type EmbeddingModelSchema = z.infer<typeof EmbeddingModelSchema>

export const EncodingFormatSchema = z.enum(['float', 'base64'])

export type EncodingFormatSchema = z.infer<typeof EncodingFormatSchema>

export const ErrorTypeSchema = z.enum([
  'Unhealthy',
  'Backend',
  'Overloaded',
  'Validation',
  'Tokenizer',
  'Empty',
])

export type ErrorTypeSchema = z.infer<typeof ErrorTypeSchema>

export const ErrorResponseSchema = z.object({ error: z.string(), error_type: ErrorTypeSchema })

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const ModelTypeSchema = z.xor([
  z.object({ classifier: ClassifierModelSchema }),
  z.object({ embedding: EmbeddingModelSchema }),
  z.object({ reranker: ClassifierModelSchema }),
])

export type ModelTypeSchema = z.infer<typeof ModelTypeSchema>

export const InfoSchema = z.object({
  auto_truncate: z.boolean(),
  docker_label: z
    .string()
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
  max_batch_requests: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
  max_batch_tokens: z
    .int()
    .min(0)
    .meta({ examples: ['2048'] }),
  max_client_batch_size: z
    .int()
    .min(0)
    .meta({ examples: ['32'] }),
  max_concurrent_requests: z
    .int()
    .min(0)
    .meta({ description: 'Router Parameters', examples: ['128'] }),
  max_input_length: z
    .int()
    .min(0)
    .meta({ examples: ['512'] }),
  model_dtype: z.string().meta({ examples: ['float16'] }),
  model_id: z.string().meta({ description: 'Model info', examples: ['thenlper/gte-base'] }),
  model_sha: z
    .string()
    .nullable()
    .meta({ examples: ['fca14538aa9956a46526bd1d0d11d69e19b5a101'] })
    .exactOptional(),
  model_type: ModelTypeSchema,
  served_model_name: z.string().meta({ examples: ['thenlper/gte-base'] }),
  sha: z
    .string()
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
  tokenization_workers: z
    .int()
    .min(0)
    .meta({ examples: ['4'] }),
  version: z.string().meta({ description: 'Router Info', examples: ['0.5.0'] }),
})

export type InfoSchema = z.infer<typeof InfoSchema>

export const OpenAICompatEmbeddingSchema = z.object({
  embedding: EmbeddingSchema,
  index: z
    .int()
    .min(0)
    .meta({ examples: ['0'] }),
  object: z.string().meta({ examples: ['embedding'] }),
})

export type OpenAICompatEmbeddingSchema = z.infer<typeof OpenAICompatEmbeddingSchema>

export const OpenAICompatErrorResponseSchema = z.object({
  code: z.int32().min(0),
  error_type: ErrorTypeSchema,
  message: z.string(),
})

export type OpenAICompatErrorResponseSchema = z.infer<typeof OpenAICompatErrorResponseSchema>

export const OpenAICompatRequestSchema = z.object({
  dimensions: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
  encoding_format: EncodingFormatSchema.default('float').exactOptional(),
  input: InputSchema,
  model: z
    .string()
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
  user: z
    .string()
    .nullable()
    .meta({ examples: ['null'] })
    .exactOptional(),
})

export type OpenAICompatRequestSchema = z.infer<typeof OpenAICompatRequestSchema>

export const OpenAICompatUsageSchema = z.object({
  prompt_tokens: z
    .int()
    .min(0)
    .meta({ examples: ['512'] }),
  total_tokens: z
    .int()
    .min(0)
    .meta({ examples: ['512'] }),
})

export type OpenAICompatUsageSchema = z.infer<typeof OpenAICompatUsageSchema>

export const OpenAICompatResponseSchema = z.object({
  data: z.array(OpenAICompatEmbeddingSchema),
  model: z.string().meta({ examples: ['thenlper/gte-base'] }),
  object: z.string().meta({ examples: ['list'] }),
  usage: OpenAICompatUsageSchema,
})

export type OpenAICompatResponseSchema = z.infer<typeof OpenAICompatResponseSchema>

export const PredictInputSchema = z
  .xor([
    z.string().meta({ description: 'A single string' }),
    z.array(z.string()).length(2).meta({ description: 'A pair of strings' }),
    z
      .array(
        z.xor([
          z.array(z.string()).length(1).meta({ description: 'A single string' }),
          z.array(z.string()).length(2).meta({ description: 'A pair of strings' }),
        ]),
      )
      .meta({ description: 'A batch' }),
  ])
  .meta({
    description:
      'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
    examples: ['What is Deep Learning?'],
  })

export type PredictInputSchema = z.infer<typeof PredictInputSchema>

export const PredictRequestSchema = z.object({
  inputs: PredictInputSchema,
  raw_scores: z
    .boolean()
    .default(false)
    .meta({ examples: ['false'] })
    .exactOptional(),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type PredictRequestSchema = z.infer<typeof PredictRequestSchema>

export const PredictionSchema = z.object({
  label: z.string().meta({ examples: ['admiration'] }),
  score: z.float32().meta({ examples: ['0.5'] }),
})

export type PredictionSchema = z.infer<typeof PredictionSchema>

export const PredictResponseSchema = z.xor([
  z.array(PredictionSchema),
  z.array(z.array(PredictionSchema)),
])

export type PredictResponseSchema = z.infer<typeof PredictResponseSchema>

export const RankSchema = z.object({
  index: z
    .int()
    .min(0)
    .meta({ examples: ['0'] }),
  score: z.float32().meta({ examples: ['1.0'] }),
  text: z
    .string()
    .nullable()
    .default('null')
    .meta({ examples: ['Deep Learning is ...'] })
    .exactOptional(),
})

export type RankSchema = z.infer<typeof RankSchema>

export const RerankRequestSchema = z.object({
  query: z.string().meta({ examples: ['What is Deep Learning?'] }),
  raw_scores: z
    .boolean()
    .default(false)
    .meta({ examples: ['false'] })
    .exactOptional(),
  return_text: z
    .boolean()
    .default(false)
    .meta({ examples: ['false'] })
    .exactOptional(),
  texts: z.array(z.string()).meta({ examples: [['Deep Learning is ...']] }),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type RerankRequestSchema = z.infer<typeof RerankRequestSchema>

export const RerankResponseSchema = z.array(RankSchema)

export type RerankResponseSchema = z.infer<typeof RerankResponseSchema>

export const SimilarityInputSchema = z.object({
  sentences: z
    .array(z.string())
    .meta({
      description: 'A list of strings which will be compared against the source_sentence.',
      examples: [['What is Machine Learning?']],
    }),
  source_sentence: z
    .string()
    .meta({
      description:
        'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
      examples: ['What is Deep Learning?'],
    }),
})

export type SimilarityInputSchema = z.infer<typeof SimilarityInputSchema>

export const SimilarityParametersSchema = z.object({
  prompt_name: z
    .string()
    .nullable()
    .default('null')
    .meta({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      examples: ['null'],
    })
    .exactOptional(),
  truncate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      examples: ['false'],
    })
    .exactOptional(),
  truncation_direction: TruncationDirectionSchema.default('right').exactOptional(),
})

export type SimilarityParametersSchema = z.infer<typeof SimilarityParametersSchema>

export const SimilarityRequestSchema = z.object({
  inputs: SimilarityInputSchema,
  parameters: SimilarityParametersSchema.nullable().default('null').exactOptional(),
})

export type SimilarityRequestSchema = z.infer<typeof SimilarityRequestSchema>

export const SimilarityResponseSchema = z.array(z.float32()).meta({ examples: [[0, 1, 0.5]] })

export type SimilarityResponseSchema = z.infer<typeof SimilarityResponseSchema>

export const SimpleTokenSchema = z.object({
  id: z
    .int32()
    .min(0)
    .meta({ examples: [0] }),
  special: z.boolean().meta({ examples: ['false'] }),
  start: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [0] })
    .exactOptional(),
  stop: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [2] })
    .exactOptional(),
  text: z.string().meta({ examples: ['test'] }),
})

export type SimpleTokenSchema = z.infer<typeof SimpleTokenSchema>

export const TokenizeInputSchema = z.xor([z.string(), z.array(z.string())])

export type TokenizeInputSchema = z.infer<typeof TokenizeInputSchema>

export const TokenizeRequestSchema = z.object({
  add_special_tokens: z
    .boolean()
    .default(true)
    .meta({ examples: ['true'] })
    .exactOptional(),
  inputs: TokenizeInputSchema,
  prompt_name: z
    .string()
    .nullable()
    .default('null')
    .meta({
      description:
        'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
      examples: ['null'],
    })
    .exactOptional(),
})

export type TokenizeRequestSchema = z.infer<typeof TokenizeRequestSchema>

export const TokenizeResponseSchema = z
  .array(z.array(SimpleTokenSchema))
  .meta({ examples: [[[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]]] })

export type TokenizeResponseSchema = z.infer<typeof TokenizeResponseSchema>
