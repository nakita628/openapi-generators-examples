import * as z from 'zod'

export const GenerateOptionsSchema = z.object({
  model: z.enum(['steve', 'slim']).default('steve').meta({ deprecated: true }).exactOptional(),
  name: z.string().max(20).exactOptional(),
  variant: z
    .enum(['classic', 'slim'])
    .meta({
      description: 'Skin variant - automatically determined based on the image if not specified',
    })
    .exactOptional(),
  visibility: z
    .union([z.literal(0), z.literal(1)])
    .default(0)
    .meta({ description: 'Visibility of the generated skin. 0 for public, 1 for private' })
    .exactOptional(),
})

export type GenerateOptionsSchema = z.infer<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = z.object({
  id: z.int(),
  name: z.string(),
  time: z.int(),
  url: z.string(),
})

export type PartialSkinInfoSchema = z.infer<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = z.object({
  signature: z.string().exactOptional(),
  url: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type TextureInfoSchema = z.infer<typeof TextureInfoSchema>

export const SkinDataSchema = z.object({
  texture: TextureInfoSchema.exactOptional(),
  uuid: z.string().exactOptional(),
})

export type SkinDataSchema = z.infer<typeof SkinDataSchema>

export const SkinInfoSchema = z.object({
  account: z.int().exactOptional(),
  accountId: z.int().meta({ deprecated: true }).exactOptional(),
  data: SkinDataSchema,
  duration: z.number().exactOptional(),
  id: z.int(),
  idStr: z.string().exactOptional(),
  model: z.enum(['slim', 'steve', 'unknown']).meta({ deprecated: true }),
  name: z.string().exactOptional(),
  private: z.boolean().exactOptional(),
  server: z.string().exactOptional(),
  timestamp: z.number().exactOptional(),
  uuid: z.string().exactOptional(),
  variant: z.enum(['classic', 'slim']).exactOptional(),
  views: z.number().exactOptional(),
})

export type SkinInfoSchema = z.infer<typeof SkinInfoSchema>

export const StatsSchema = z.object({
  delay: z.number().exactOptional(),
  server: z.string().exactOptional(),
})

export type StatsSchema = z.infer<typeof StatsSchema>

export const UserValidationSchema = z.object({
  name: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
  valid: z.boolean(),
})

export type UserValidationSchema = z.infer<typeof UserValidationSchema>
