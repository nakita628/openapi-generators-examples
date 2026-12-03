import { Schema } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const JsonObjectSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) =>
    Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
  ),
)

export type JsonObjectSchema = Schema.Schema.Type<typeof JsonObjectSchema>
