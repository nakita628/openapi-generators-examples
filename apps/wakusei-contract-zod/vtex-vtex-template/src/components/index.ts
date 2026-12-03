import * as z from 'zod'

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  tag: z.string().exactOptional(),
})

export type PetSchema = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema)

export type PetsSchema = z.infer<typeof PetsSchema>
