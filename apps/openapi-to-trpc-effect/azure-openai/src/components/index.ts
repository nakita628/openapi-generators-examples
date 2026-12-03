import { Schema } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      param: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>
