import * as v from 'valibot'

export const ArcSchema = v.object({
  dir: v.string(),
  end: v.pipe(v.number(), v.integer()),
  label: v.string(),
  start: v.pipe(v.number(), v.integer()),
  text: v.string(),
})

export type ArcSchema = v.InferOutput<typeof ArcSchema>

export const WordSchema = v.object({ tag: v.string(), text: v.string() })

export type WordSchema = v.InferOutput<typeof WordSchema>

export const DependenciesOutSchema = v.object({
  arcs: v.array(ArcSchema),
  words: v.array(WordSchema),
})

export type DependenciesOutSchema = v.InferOutput<typeof DependenciesOutSchema>

export const EntityOutSchema = v.object({
  end: v.pipe(v.number(), v.integer()),
  start: v.pipe(v.number(), v.integer()),
  text: v.string(),
  type: v.string(),
})

export type EntityOutSchema = v.InferOutput<typeof EntityOutSchema>

export const EntitiesOutSchema = v.object({ entities: v.array(EntityOutSchema) })

export type EntitiesOutSchema = v.InferOutput<typeof EntitiesOutSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = v.object({
  dependencies: DependenciesOutSchema,
  sentence: v.string(),
})

export type SentenceDependencyOutSchema = v.InferOutput<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = v.object({
  sentence_dependencies: v.array(SentenceDependencyOutSchema),
})

export type SentenceDependenciesOutSchema = v.InferOutput<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = v.object({ text: v.string() })

export type UserRequestInSchema = v.InferOutput<typeof UserRequestInSchema>

export const VersionOutSchema = v.object({ spacy: v.string() })

export type VersionOutSchema = v.InferOutput<typeof VersionOutSchema>
