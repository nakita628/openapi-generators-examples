import * as v from 'valibot'

export const GenerateOptionsSchema = v.object({
  model: v.pipe(
    v.optional(v.picklist(['steve', 'slim']), 'steve'),
    v.metadata({ deprecated: true }),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  variant: v.optional(
    v.pipe(
      v.picklist(['classic', 'slim']),
      v.description('Skin variant - automatically determined based on the image if not specified'),
    ),
  ),
  visibility: v.pipe(
    v.optional(v.union([v.literal(0), v.literal(1)]), 0),
    v.description('Visibility of the generated skin. 0 for public, 1 for private'),
  ),
})

export type GenerateOptionsSchema = v.InferOutput<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  name: v.string(),
  time: v.pipe(v.number(), v.integer()),
  url: v.string(),
})

export type PartialSkinInfoSchema = v.InferOutput<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = v.partial(
  v.object({ signature: v.string(), url: v.string(), value: v.string() }),
)

export type TextureInfoSchema = v.InferOutput<typeof TextureInfoSchema>

export const SkinDataSchema = v.partial(v.object({ texture: TextureInfoSchema, uuid: v.string() }))

export type SkinDataSchema = v.InferOutput<typeof SkinDataSchema>

export const SkinInfoSchema = v.object({
  account: v.optional(v.pipe(v.number(), v.integer())),
  accountId: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true }))),
  data: SkinDataSchema,
  duration: v.optional(v.number()),
  id: v.pipe(v.number(), v.integer()),
  idStr: v.optional(v.string()),
  model: v.pipe(v.picklist(['slim', 'steve', 'unknown']), v.metadata({ deprecated: true })),
  name: v.optional(v.string()),
  private: v.optional(v.boolean()),
  server: v.optional(v.string()),
  timestamp: v.optional(v.number()),
  uuid: v.optional(v.string()),
  variant: v.optional(v.picklist(['classic', 'slim'])),
  views: v.optional(v.number()),
})

export type SkinInfoSchema = v.InferOutput<typeof SkinInfoSchema>

export const StatsSchema = v.partial(v.object({ delay: v.number(), server: v.string() }))

export type StatsSchema = v.InferOutput<typeof StatsSchema>

export const UserValidationSchema = v.object({
  name: v.optional(v.string()),
  uuid: v.optional(v.string()),
  valid: v.boolean(),
})

export type UserValidationSchema = v.InferOutput<typeof UserValidationSchema>
