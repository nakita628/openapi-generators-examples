import { type } from 'arktype'

export const SourceSchema = type("'email' | 'web' | 'file' | 'chat'").describe('An enumeration.')

export type SourceSchema = typeof SourceSchema.infer

export const DocumentChunkMetadataSchema = type({
  'author?': 'string',
  'collection_id?': 'string',
  'created_at?': 'string',
  'document_id?': 'string',
  'keywords?': 'string[]',
  'language?': 'string',
  'source?': SourceSchema,
  'source_id?': 'string',
  'time_period?': 'string',
  'updated_at?': 'string',
  'url?': 'string',
  'user_id?': 'string',
})

export type DocumentChunkMetadataSchema = typeof DocumentChunkMetadataSchema.infer

export const DocumentChunkWithScoreSchema = type({
  'embedding?': 'number[]',
  'id?': 'string',
  metadata: DocumentChunkMetadataSchema,
  score: 'number',
  text: 'string',
})

export type DocumentChunkWithScoreSchema = typeof DocumentChunkWithScoreSchema.infer

export const DocumentMetadataFilterSchema = type({
  'author?': 'string',
  'collection_id?': 'string',
  'document_id?': 'string',
  'end_date?': 'string',
  'keywords?': 'string[]',
  'language?': 'string',
  'source?': SourceSchema,
  'source_id?': 'string',
  'start_date?': 'string',
  'time_period?': 'string',
  'user_id?': 'string',
})

export type DocumentMetadataFilterSchema = typeof DocumentMetadataFilterSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const QuerySchema = type({
  'filter?': DocumentMetadataFilterSchema,
  query: 'string',
  'top_k?': 'number.integer',
})

export type QuerySchema = typeof QuerySchema.infer

export const QueryRequestSchema = type({
  'namespace?': 'string',
  queries: type(QuerySchema).array(),
})

export type QueryRequestSchema = typeof QueryRequestSchema.infer

export const QueryResultSchema = type({
  query: 'string',
  results: type(DocumentChunkWithScoreSchema).array(),
})

export type QueryResultSchema = typeof QueryResultSchema.infer

export const QueryResponseSchema = type({ results: type(QueryResultSchema).array() })

export type QueryResponseSchema = typeof QueryResponseSchema.infer
