import { type } from 'arktype'

export const EmbeddingEncodingFormatSchema = type("'float' | 'base64'")

export type EmbeddingEncodingFormatSchema = typeof EmbeddingEncodingFormatSchema.infer

export const AudioEmbeddingInputSchema = type({
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
}).describe('LEGACY, DO NO LONGER UPDATE')

export type AudioEmbeddingInputSchema = typeof AudioEmbeddingInputSchema.infer

export const ClassifyInputSchema = type({
  input: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 2048')),
  'model?': 'string',
  'raw_scores?': 'boolean',
})

export type ClassifyInputSchema = typeof ClassifyInputSchema.infer

export const ClassifyObjectSchema = type({ score: 'number', label: 'string' })

export type ClassifyObjectSchema = typeof ClassifyObjectSchema.infer

export const UsageSchema = type({ prompt_tokens: 'number.integer', total_tokens: 'number.integer' })

export type UsageSchema = typeof UsageSchema.infer

export const ClassifyResultSchema = type({
  'object?': "'classify'",
  data: type(type(ClassifyObjectSchema).array()).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
}).describe('Result of classification.')

export type ClassifyResultSchema = typeof ClassifyResultSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const ImageEmbeddingInputSchema = type({
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
}).describe('LEGACY, DO NO LONGER UPDATE')

export type ImageEmbeddingInputSchema = typeof ImageEmbeddingInputSchema.infer

export const ModelInfoSchema = type({
  id: 'string',
  stats: type({}),
  'object?': "'model'",
  'owned_by?': "'infinity'",
  'created?': 'number.integer',
  'backend?': 'string',
  'capabilities?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
})

export type ModelInfoSchema = typeof ModelInfoSchema.infer

export const OpenAIEmbeddingInputTextSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
        ),
      ).array(),
    ).and(type('1 <= unknown[] <= 2048')),
  ).or(
    type('string').narrow(
      (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
    ),
  ),
  'modality?': "'text'",
}).describe('helper')

export type OpenAIEmbeddingInputTextSchema = typeof OpenAIEmbeddingInputTextSchema.infer

export const OpenAIEmbeddingInputAudioSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'modality?': "'audio'",
})

export type OpenAIEmbeddingInputAudioSchema = typeof OpenAIEmbeddingInputAudioSchema.infer

export const OpenAIEmbeddingInputImageSchema = type({
  'model?': 'string',
  'encoding_format?': EmbeddingEncodingFormatSchema,
  'user?': 'string | null',
  'dimensions?': 'number.integer',
  input: type(
    type(
      type(
        type(
          type(
            type('string').and(
              /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
            ),
          ).or(
            type('string.url')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
              ),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 32')),
    ).or(
      type('string').and(
        /data:(?P<mimetype>[\w]+\/[\w\-\+\.]+)?(?:\;name\=(?P<name>[\w\.\-%!*'~\(\)]+))?(?:\;charset\=(?P<charset>[\w\-\+\.]+))?(?P<base64>\;base64)?,(?P<data>.*)/,
      ),
    ),
  ).or(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  ),
  'modality?': "'image'",
})

export type OpenAIEmbeddingInputImageSchema = typeof OpenAIEmbeddingInputImageSchema.infer

export const MultiModalOpenAIEmbeddingSchema = type(
  type(OpenAIEmbeddingInputTextSchema).or(OpenAIEmbeddingInputAudioSchema),
).or(OpenAIEmbeddingInputImageSchema)

export type MultiModalOpenAIEmbeddingSchema = typeof MultiModalOpenAIEmbeddingSchema.infer

export const EmbeddingObjectSchema = type({
  'object?': "'embedding'",
  embedding: 'number[] | File | number[][]',
  index: 'number.integer',
})

export type EmbeddingObjectSchema = typeof EmbeddingObjectSchema.infer

export const OpenAIEmbeddingResultSchema = type({
  'object?': "'list'",
  data: type(EmbeddingObjectSchema).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
})

export type OpenAIEmbeddingResultSchema = typeof OpenAIEmbeddingResultSchema.infer

export const OpenAIModelInfoSchema = type({
  data: type(ModelInfoSchema).array(),
  'object?': 'string',
})

export type OpenAIModelInfoSchema = typeof OpenAIModelInfoSchema.infer

export const ReRankObjectSchema = type({
  relevance_score: 'number',
  index: 'number.integer',
  'document?': 'string | null',
})

export type ReRankObjectSchema = typeof ReRankObjectSchema.infer

export const ReRankResultSchema = type({
  'object?': "'rerank'",
  results: type(ReRankObjectSchema).array(),
  model: 'string',
  usage: UsageSchema,
  'id?': 'string',
  'created?': 'number.integer',
}).describe('Following the Cohere protocol for Rerankers.')

export type ReRankResultSchema = typeof ReRankResultSchema.infer

export const RerankInputSchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
  ),
  documents: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 122880 || ctx.mustBe('at most 122880 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 2048')),
  'return_documents?': 'boolean',
  'raw_scores?': 'boolean',
  'model?': 'string',
  'top_n?': 'number.integer > 0 | null',
}).describe('Input for reranking')

export type RerankInputSchema = typeof RerankInputSchema.infer
