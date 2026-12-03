import * as v from 'valibot'

export const ClassifierModelSchema = v.object({
  id2label: v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ '0': 'LABEL' }] })),
  label2id: v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.metadata({ examples: [{ LABEL: 0 }] }),
  ),
})

export type ClassifierModelSchema = v.InferOutput<typeof ClassifierModelSchema>

export const InputIdsSchema = v.union([
  v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
  v.array(
    v.array(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    ),
  ),
])

export type InputIdsSchema = v.InferOutput<typeof InputIdsSchema>

export const DecodeRequestSchema = v.object({
  ids: InputIdsSchema,
  skip_special_tokens: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: ['true'] })),
})

export type DecodeRequestSchema = v.InferOutput<typeof DecodeRequestSchema>

export const DecodeResponseSchema = v.pipe(
  v.array(v.string()),
  v.metadata({ examples: [['test']] }),
)

export type DecodeResponseSchema = v.InferOutput<typeof DecodeResponseSchema>

export const InputTypeSchema = v.union([
  v.string(),
  v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
])

export type InputTypeSchema = v.InferOutput<typeof InputTypeSchema>

export const InputSchema = v.union([InputTypeSchema, v.array(InputTypeSchema)])

export type InputSchema = v.InferOutput<typeof InputSchema>

export const TruncationDirectionSchema = v.picklist(['Left', 'Right'])

export type TruncationDirectionSchema = v.InferOutput<typeof TruncationDirectionSchema>

export const EmbedAllRequestSchema = v.object({
  inputs: InputSchema,
  prompt_name: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.description(
      'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
    ),
    v.metadata({ examples: ['null'] }),
  ),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type EmbedAllRequestSchema = v.InferOutput<typeof EmbedAllRequestSchema>

export const EmbedAllResponseSchema = v.pipe(
  v.array(
    v.array(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
  ),
  v.metadata({ examples: [[[[0, 1, 2]]]] }),
)

export type EmbedAllResponseSchema = v.InferOutput<typeof EmbedAllResponseSchema>

export const EmbedRequestSchema = v.object({
  dimensions: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'The number of dimensions that the output embeddings should have. If not set, the original\nshape of the representation will be returned instead.',
      ),
      v.metadata({ examples: ['null'] }),
    ),
  ),
  inputs: InputSchema,
  normalize: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: ['true'] })),
  prompt_name: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.description(
      'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
    ),
    v.metadata({ examples: ['null'] }),
  ),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type EmbedRequestSchema = v.InferOutput<typeof EmbedRequestSchema>

export const EmbedResponseSchema = v.pipe(
  v.array(
    v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  v.metadata({ examples: [[[0, 1, 2]]] }),
)

export type EmbedResponseSchema = v.InferOutput<typeof EmbedResponseSchema>

export const EmbedSparseRequestSchema = v.object({
  inputs: InputSchema,
  prompt_name: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.description(
      'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
    ),
    v.metadata({ examples: ['null'] }),
  ),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type EmbedSparseRequestSchema = v.InferOutput<typeof EmbedSparseRequestSchema>

export const SparseValueSchema = v.object({
  index: v.pipe(v.number(), v.integer(), v.minValue(0)),
  value: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
})

export type SparseValueSchema = v.InferOutput<typeof SparseValueSchema>

export const EmbedSparseResponseSchema = v.array(v.array(SparseValueSchema))

export type EmbedSparseResponseSchema = v.InferOutput<typeof EmbedSparseResponseSchema>

export const EmbeddingSchema = v.union([
  v.array(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  v.string(),
])

export type EmbeddingSchema = v.InferOutput<typeof EmbeddingSchema>

export const EmbeddingModelSchema = v.object({
  pooling: v.pipe(v.string(), v.metadata({ examples: ['cls'] })),
})

export type EmbeddingModelSchema = v.InferOutput<typeof EmbeddingModelSchema>

export const EncodingFormatSchema = v.picklist(['float', 'base64'])

export type EncodingFormatSchema = v.InferOutput<typeof EncodingFormatSchema>

export const ErrorTypeSchema = v.picklist([
  'Unhealthy',
  'Backend',
  'Overloaded',
  'Validation',
  'Tokenizer',
  'Empty',
])

export type ErrorTypeSchema = v.InferOutput<typeof ErrorTypeSchema>

export const ErrorResponseSchema = v.object({ error: v.string(), error_type: ErrorTypeSchema })

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const ModelTypeSchema = v.union([
  v.object({ classifier: ClassifierModelSchema }),
  v.object({ embedding: EmbeddingModelSchema }),
  v.object({ reranker: ClassifierModelSchema }),
])

export type ModelTypeSchema = v.InferOutput<typeof ModelTypeSchema>

export const InfoSchema = v.object({
  auto_truncate: v.boolean(),
  docker_label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
  max_batch_requests: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: ['null'] }),
    ),
  ),
  max_batch_tokens: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['2048'] }),
  ),
  max_client_batch_size: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['32'] }),
  ),
  max_concurrent_requests: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Router Parameters'),
    v.metadata({ examples: ['128'] }),
  ),
  max_input_length: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['512'] }),
  ),
  model_dtype: v.pipe(v.string(), v.metadata({ examples: ['float16'] })),
  model_id: v.pipe(
    v.string(),
    v.description('Model info'),
    v.metadata({ examples: ['thenlper/gte-base'] }),
  ),
  model_sha: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['fca14538aa9956a46526bd1d0d11d69e19b5a101'] }),
    ),
  ),
  model_type: ModelTypeSchema,
  served_model_name: v.pipe(v.string(), v.metadata({ examples: ['thenlper/gte-base'] })),
  sha: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
  tokenization_workers: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['4'] }),
  ),
  version: v.pipe(v.string(), v.description('Router Info'), v.metadata({ examples: ['0.5.0'] })),
})

export type InfoSchema = v.InferOutput<typeof InfoSchema>

export const OpenAICompatEmbeddingSchema = v.object({
  embedding: EmbeddingSchema,
  index: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: ['0'] })),
  object: v.pipe(v.string(), v.metadata({ examples: ['embedding'] })),
})

export type OpenAICompatEmbeddingSchema = v.InferOutput<typeof OpenAICompatEmbeddingSchema>

export const OpenAICompatErrorResponseSchema = v.object({
  code: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
  ),
  error_type: ErrorTypeSchema,
  message: v.string(),
})

export type OpenAICompatErrorResponseSchema = v.InferOutput<typeof OpenAICompatErrorResponseSchema>

export const OpenAICompatRequestSchema = v.object({
  dimensions: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: ['null'] }),
    ),
  ),
  encoding_format: v.optional(EncodingFormatSchema, 'float'),
  input: InputSchema,
  model: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
  user: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
})

export type OpenAICompatRequestSchema = v.InferOutput<typeof OpenAICompatRequestSchema>

export const OpenAICompatUsageSchema = v.object({
  prompt_tokens: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['512'] }),
  ),
  total_tokens: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.metadata({ examples: ['512'] }),
  ),
})

export type OpenAICompatUsageSchema = v.InferOutput<typeof OpenAICompatUsageSchema>

export const OpenAICompatResponseSchema = v.object({
  data: v.array(OpenAICompatEmbeddingSchema),
  model: v.pipe(v.string(), v.metadata({ examples: ['thenlper/gte-base'] })),
  object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  usage: OpenAICompatUsageSchema,
})

export type OpenAICompatResponseSchema = v.InferOutput<typeof OpenAICompatResponseSchema>

export const PredictInputSchema = v.pipe(
  v.union([
    v.pipe(v.string(), v.description('A single string')),
    v.pipe(v.pipe(v.array(v.string()), v.length(2)), v.description('A pair of strings')),
    v.pipe(
      v.array(
        v.union([
          v.pipe(v.pipe(v.array(v.string()), v.length(1)), v.description('A single string')),
          v.pipe(v.pipe(v.array(v.string()), v.length(2)), v.description('A pair of strings')),
        ]),
      ),
      v.description('A batch'),
    ),
  ]),
  v.description(
    'Model input. Can be either a single string, a pair of strings or a batch of mixed single and pairs of strings.',
  ),
  v.metadata({ examples: ['What is Deep Learning?'] }),
)

export type PredictInputSchema = v.InferOutput<typeof PredictInputSchema>

export const PredictRequestSchema = v.object({
  inputs: PredictInputSchema,
  raw_scores: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: ['false'] })),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type PredictRequestSchema = v.InferOutput<typeof PredictRequestSchema>

export const PredictionSchema = v.object({
  label: v.pipe(v.string(), v.metadata({ examples: ['admiration'] })),
  score: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.metadata({ examples: ['0.5'] }),
  ),
})

export type PredictionSchema = v.InferOutput<typeof PredictionSchema>

export const PredictResponseSchema = v.union([
  v.array(PredictionSchema),
  v.array(v.array(PredictionSchema)),
])

export type PredictResponseSchema = v.InferOutput<typeof PredictResponseSchema>

export const RankSchema = v.object({
  index: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: ['0'] })),
  score: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.metadata({ examples: ['1.0'] }),
  ),
  text: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.metadata({ examples: ['Deep Learning is ...'] }),
  ),
})

export type RankSchema = v.InferOutput<typeof RankSchema>

export const RerankRequestSchema = v.object({
  query: v.pipe(v.string(), v.metadata({ examples: ['What is Deep Learning?'] })),
  raw_scores: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: ['false'] })),
  return_text: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: ['false'] })),
  texts: v.pipe(v.array(v.string()), v.metadata({ examples: [['Deep Learning is ...']] })),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type RerankRequestSchema = v.InferOutput<typeof RerankRequestSchema>

export const RerankResponseSchema = v.array(RankSchema)

export type RerankResponseSchema = v.InferOutput<typeof RerankResponseSchema>

export const SimilarityInputSchema = v.object({
  sentences: v.pipe(
    v.array(v.string()),
    v.description('A list of strings which will be compared against the source_sentence.'),
    v.metadata({ examples: [['What is Machine Learning?']] }),
  ),
  source_sentence: v.pipe(
    v.string(),
    v.description(
      'The string that you wish to compare the other strings with. This can be a phrase, sentence,\nor longer passage, depending on the model being used.',
    ),
    v.metadata({ examples: ['What is Deep Learning?'] }),
  ),
})

export type SimilarityInputSchema = v.InferOutput<typeof SimilarityInputSchema>

export const SimilarityParametersSchema = v.object({
  prompt_name: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.description(
      'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
    ),
    v.metadata({ examples: ['null'] }),
  ),
  truncate: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to truncate inputs that are longer than the maximum supported size. Defaults to\nthe `--auto-truncate` value of the server, which is `true` unless changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  truncation_direction: v.optional(TruncationDirectionSchema, 'right'),
})

export type SimilarityParametersSchema = v.InferOutput<typeof SimilarityParametersSchema>

export const SimilarityRequestSchema = v.object({
  inputs: SimilarityInputSchema,
  parameters: v.optional(v.nullable(SimilarityParametersSchema), 'null'),
})

export type SimilarityRequestSchema = v.InferOutput<typeof SimilarityRequestSchema>

export const SimilarityResponseSchema = v.pipe(
  v.array(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  v.metadata({ examples: [[0, 1, 0.5]] }),
)

export type SimilarityResponseSchema = v.InferOutput<typeof SimilarityResponseSchema>

export const SimpleTokenSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.metadata({ examples: [0] }),
  ),
  special: v.pipe(v.boolean(), v.metadata({ examples: ['false'] })),
  start: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [0] }),
    ),
  ),
  stop: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [2] }),
    ),
  ),
  text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
})

export type SimpleTokenSchema = v.InferOutput<typeof SimpleTokenSchema>

export const TokenizeInputSchema = v.union([v.string(), v.array(v.string())])

export type TokenizeInputSchema = v.InferOutput<typeof TokenizeInputSchema>

export const TokenizeRequestSchema = v.object({
  add_special_tokens: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: ['true'] })),
  inputs: TokenizeInputSchema,
  prompt_name: v.pipe(
    v.optional(v.nullable(v.string()), 'null'),
    v.description(
      'The name of the prompt that should be used by for encoding. If not set, no prompt\nwill be applied.\n\nMust be a key in the `sentence-transformers` configuration `prompts` dictionary.\n\nFor example if ``prompt_name`` is "query" and the ``prompts`` is {"query": "query: ", ...},\nthen the sentence "What is the capital of France?" will be encoded as\n"query: What is the capital of France?" because the prompt text will be prepended before\nany text to encode.',
    ),
    v.metadata({ examples: ['null'] }),
  ),
})

export type TokenizeRequestSchema = v.InferOutput<typeof TokenizeRequestSchema>

export const TokenizeResponseSchema = v.pipe(
  v.array(v.array(SimpleTokenSchema)),
  v.metadata({ examples: [[[{ id: 0, special: false, start: 0, stop: 2, text: 'test' }]]] }),
)

export type TokenizeResponseSchema = v.InferOutput<typeof TokenizeResponseSchema>
