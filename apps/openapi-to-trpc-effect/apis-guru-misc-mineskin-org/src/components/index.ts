import { Effect, Schema } from 'effect'

export const GenerateOptionsSchema = Schema.Struct({
  model: Schema.Literals(['steve', 'slim'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('steve')))
    .annotate({ jsonSchemaDeprecated: true }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  variant: Schema.optionalKey(
    Schema.Literals(['classic', 'slim']).annotate({
      description: 'Skin variant - automatically determined based on the image if not specified',
    }),
  ),
  visibility: Schema.Literals([0, 1])
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Visibility of the generated skin. 0 for public, 1 for private' }),
})

export type GenerateOptionsSchema = Schema.Schema.Type<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  time: Schema.Number.check(Schema.isInt()),
  url: Schema.String,
})

export type PartialSkinInfoSchema = Schema.Schema.Type<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = Schema.Struct({
  signature: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TextureInfoSchema = Schema.Schema.Type<typeof TextureInfoSchema>

export const SkinDataSchema = Schema.Struct({
  texture: Schema.optionalKey(TextureInfoSchema),
  uuid: Schema.optionalKey(Schema.String),
})

export type SkinDataSchema = Schema.Schema.Type<typeof SkinDataSchema>

export const SkinInfoSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  accountId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
  ),
  data: SkinDataSchema,
  duration: Schema.optionalKey(Schema.Number),
  id: Schema.Number.check(Schema.isInt()),
  idStr: Schema.optionalKey(Schema.String),
  model: Schema.Literals(['slim', 'steve', 'unknown']).annotate({ jsonSchemaDeprecated: true }),
  name: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
  server: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number),
  uuid: Schema.optionalKey(Schema.String),
  variant: Schema.optionalKey(Schema.Literals(['classic', 'slim'])),
  views: Schema.optionalKey(Schema.Number),
})

export type SkinInfoSchema = Schema.Schema.Type<typeof SkinInfoSchema>

export const StatsSchema = Schema.Struct({
  delay: Schema.optionalKey(Schema.Number),
  server: Schema.optionalKey(Schema.String),
})

export type StatsSchema = Schema.Schema.Type<typeof StatsSchema>

export const UserValidationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
  valid: Schema.Boolean,
})

export type UserValidationSchema = Schema.Schema.Type<typeof UserValidationSchema>
