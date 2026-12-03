import { Schema } from 'effect'

export const RefSchema = Schema.Number.check(Schema.isInt())

export type RefSchema = Schema.Schema.Type<typeof RefSchema>

export const RefWithRefSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  text: Schema.optionalKey(Schema.String),
  array: Schema.optionalKey(Schema.Array(RefSchema)),
})

export type RefWithRefSchema = Schema.Schema.Type<typeof RefWithRefSchema>
