import { Schema } from 'effect'

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = Schema.Struct({ query: Schema.String, website: Schema.String })

export type SerpDataSchema = Schema.Schema.Type<typeof SerpDataSchema>
