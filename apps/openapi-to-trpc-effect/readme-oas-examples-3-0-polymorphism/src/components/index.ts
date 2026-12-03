import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const PetSchema = Schema.Struct({ pet_type: Schema.String })

export type PetSchema = Schema.Schema.Type<typeof PetSchema>

export const DogSchema = (() => {
  const M0 = PetSchema
  const M1 = Schema.Struct({
    bark: Schema.optionalKey(Schema.Boolean),
    breed: Schema.optionalKey(Schema.Literals(['Dingo', 'Husky', 'Retriever', 'Shepherd'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DogSchema = Schema.Schema.Type<typeof DogSchema>

export const CatSchema = (() => {
  const M0 = PetSchema
  const M1 = Schema.Struct({
    hunts: Schema.optionalKey(Schema.Boolean),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CatSchema = Schema.Schema.Type<typeof CatSchema>

export const Object1Schema = Schema.Struct({
  a: Schema.optionalKey(Schema.String),
  b: Schema.optionalKey(Schema.String),
})

export type Object1Schema = Schema.Schema.Type<typeof Object1Schema>

export const Object2Schema = Schema.Struct({
  c: Schema.optionalKey(Schema.String),
  d: Schema.optionalKey(Schema.String),
})

export type Object2Schema = Schema.Schema.Type<typeof Object2Schema>

export const String1Schema = Schema.String

export type String1Schema = Schema.Schema.Type<typeof String1Schema>

export const String2Schema = Schema.String

export type String2Schema = Schema.Schema.Type<typeof String2Schema>
