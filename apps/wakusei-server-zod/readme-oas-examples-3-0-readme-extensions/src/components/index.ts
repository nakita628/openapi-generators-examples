import * as z from 'zod'

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().meta({ examples: ['doggie'] }),
  photoUrls: z.array(z.string()),
  tags: z.array(TagSchema).exactOptional(),
  status: z
    .enum(['available', 'pending', 'sold'])
    .meta({ description: 'pet status in the store' })
    .exactOptional(),
})

export type PetSchema = z.infer<typeof PetSchema>
