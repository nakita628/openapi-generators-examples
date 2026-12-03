import { Schema } from 'effect'

export const ResultSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  permalink: Schema.optionalKey(Schema.String),
})

export type ResultSchema = Schema.Schema.Type<typeof ResultSchema>

export const SearchRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'Search query' }),
})

export type SearchRequestSchema = Schema.Schema.Type<typeof SearchRequestSchema>
