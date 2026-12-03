import * as z from 'zod'

export const NewPetSchema = z.object({ name: z.string(), tag: z.string().exactOptional() })

export type NewPetSchema = z.infer<typeof NewPetSchema>

export const PetSchema = z.intersection(
  NewPetSchema,
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
)

export type PetSchema = z.infer<typeof PetSchema>

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type ErrorSchema = z.infer<typeof ErrorSchema>
