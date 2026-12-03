import * as v from 'valibot'

export const SourceSchema = v.pipe(
  v.picklist(['email', 'web', 'file', 'chat']),
  v.description('An enumeration.'),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const DocumentChunkMetadataSchema = v.partial(
  v.object({
    author: v.string(),
    collection_id: v.string(),
    created_at: v.string(),
    document_id: v.string(),
    keywords: v.array(v.string()),
    language: v.string(),
    source: SourceSchema,
    source_id: v.string(),
    time_period: v.string(),
    updated_at: v.string(),
    url: v.string(),
    user_id: v.string(),
  }),
)

export type DocumentChunkMetadataSchema = v.InferOutput<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = v.object({
  embedding: v.optional(v.array(v.number())),
  id: v.optional(v.string()),
  metadata: DocumentChunkMetadataSchema,
  score: v.number(),
  text: v.string(),
})

export type DocumentChunkWithScoreSchema = v.InferOutput<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = v.partial(
  v.object({
    author: v.string(),
    collection_id: v.string(),
    document_id: v.string(),
    end_date: v.string(),
    keywords: v.array(v.string()),
    language: v.string(),
    source: SourceSchema,
    source_id: v.string(),
    start_date: v.string(),
    time_period: v.string(),
    user_id: v.string(),
  }),
)

export type DocumentMetadataFilterSchema = v.InferOutput<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const QuerySchema = v.object({
  filter: v.optional(DocumentMetadataFilterSchema),
  query: v.string(),
  top_k: v.optional(v.pipe(v.number(), v.integer()), 3),
})

export type QuerySchema = v.InferOutput<typeof QuerySchema>

export const QueryRequestSchema = v.object({
  namespace: v.optional(v.string()),
  queries: v.array(QuerySchema),
})

export type QueryRequestSchema = v.InferOutput<typeof QueryRequestSchema>

export const QueryResultSchema = v.object({
  query: v.string(),
  results: v.array(DocumentChunkWithScoreSchema),
})

export type QueryResultSchema = v.InferOutput<typeof QueryResultSchema>

export const QueryResponseSchema = v.object({ results: v.array(QueryResultSchema) })

export type QueryResponseSchema = v.InferOutput<typeof QueryResponseSchema>
