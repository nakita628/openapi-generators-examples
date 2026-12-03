import { Schema, SchemaTransformation } from 'effect'

export const PetSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  tag: Schema.optionalKey(Schema.String),
})

export type PetSchema = Schema.Schema.Type<typeof PetSchema>

export const PetsSchema = Schema.Array(PetSchema)

export type PetsSchema = Schema.Schema.Type<typeof PetsSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()),
  message: Schema.String,
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
