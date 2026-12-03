import * as z from 'zod'

export const PetSchema = z.object({
  name: z.string().exactOptional(),
  petType: z.enum(['Cat', 'Dog']).exactOptional(),
})

export type PetSchema = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema)

export type PetsSchema = z.infer<typeof PetsSchema>

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const TokenSchema = z.object({
  access_token: z.int32(),
  token_type: z.string(),
  expires_in: z.int32(),
})

export type TokenSchema = z.infer<typeof TokenSchema>

export const UserSchema = z.object({
  id: z.number().exactOptional(),
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>
