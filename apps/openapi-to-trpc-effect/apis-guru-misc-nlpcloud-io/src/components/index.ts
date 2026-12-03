import { Schema } from 'effect'

export const ArcSchema = Schema.Struct({
  dir: Schema.String,
  end: Schema.Number.check(Schema.isInt()),
  label: Schema.String,
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
})

export type ArcSchema = Schema.Schema.Type<typeof ArcSchema>

export const WordSchema = Schema.Struct({ tag: Schema.String, text: Schema.String })

export type WordSchema = Schema.Schema.Type<typeof WordSchema>

export const DependenciesOutSchema = Schema.Struct({
  arcs: Schema.Array(ArcSchema),
  words: Schema.Array(WordSchema),
})

export type DependenciesOutSchema = Schema.Schema.Type<typeof DependenciesOutSchema>

export const EntityOutSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt()),
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
  type: Schema.String,
})

export type EntityOutSchema = Schema.Schema.Type<typeof EntityOutSchema>

export const EntitiesOutSchema = Schema.Struct({ entities: Schema.Array(EntityOutSchema) })

export type EntitiesOutSchema = Schema.Schema.Type<typeof EntitiesOutSchema>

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

export const SentenceDependencyOutSchema = Schema.Struct({
  dependencies: DependenciesOutSchema,
  sentence: Schema.String,
})

export type SentenceDependencyOutSchema = Schema.Schema.Type<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = Schema.Struct({
  sentence_dependencies: Schema.Array(SentenceDependencyOutSchema),
})

export type SentenceDependenciesOutSchema = Schema.Schema.Type<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = Schema.Struct({ text: Schema.String })

export type UserRequestInSchema = Schema.Schema.Type<typeof UserRequestInSchema>

export const VersionOutSchema = Schema.Struct({ spacy: Schema.String })

export type VersionOutSchema = Schema.Schema.Type<typeof VersionOutSchema>
