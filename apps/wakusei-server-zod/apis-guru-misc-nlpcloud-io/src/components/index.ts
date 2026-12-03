import * as z from 'zod'

export const ArcSchema = z.object({
  dir: z.string(),
  end: z.int(),
  label: z.string(),
  start: z.int(),
  text: z.string(),
})

export type ArcSchema = z.infer<typeof ArcSchema>

export const WordSchema = z.object({ tag: z.string(), text: z.string() })

export type WordSchema = z.infer<typeof WordSchema>

export const DependenciesOutSchema = z.object({
  arcs: z.array(ArcSchema),
  words: z.array(WordSchema),
})

export type DependenciesOutSchema = z.infer<typeof DependenciesOutSchema>

export const EntityOutSchema = z.object({
  end: z.int(),
  start: z.int(),
  text: z.string(),
  type: z.string(),
})

export type EntityOutSchema = z.infer<typeof EntityOutSchema>

export const EntitiesOutSchema = z.object({ entities: z.array(EntityOutSchema) })

export type EntitiesOutSchema = z.infer<typeof EntitiesOutSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationErrorSchema = z.infer<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = z.object({
  dependencies: DependenciesOutSchema,
  sentence: z.string(),
})

export type SentenceDependencyOutSchema = z.infer<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = z.object({
  sentence_dependencies: z.array(SentenceDependencyOutSchema),
})

export type SentenceDependenciesOutSchema = z.infer<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = z.object({ text: z.string() })

export type UserRequestInSchema = z.infer<typeof UserRequestInSchema>

export const VersionOutSchema = z.object({ spacy: z.string() })

export type VersionOutSchema = z.infer<typeof VersionOutSchema>
