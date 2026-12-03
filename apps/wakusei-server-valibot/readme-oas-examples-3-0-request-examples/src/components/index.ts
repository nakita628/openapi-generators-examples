import * as v from 'valibot'

export const PetSchema = v.partial(
  v.object({ name: v.string(), petType: v.picklist(['Cat', 'Dog']) }),
)

export type PetSchema = v.InferOutput<typeof PetSchema>

export const PetsSchema = v.array(PetSchema)

export type PetsSchema = v.InferOutput<typeof PetsSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TokenSchema = v.object({
  access_token: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  token_type: v.string(),
  expires_in: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const UserSchema = v.partial(
  v.object({ id: v.number(), email: v.string(), name: v.string() }),
)

export type UserSchema = v.InferOutput<typeof UserSchema>
