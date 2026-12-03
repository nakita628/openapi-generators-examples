import { Schema } from 'effect'

export const SharedUserSchema = Schema.Struct({
  '': Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type SharedUserSchema = Schema.Schema.Type<typeof SharedUserSchema>

export const StandarderrorSchema = Schema.Unknown

export type StandarderrorSchema = Schema.Schema.Type<typeof StandarderrorSchema>
