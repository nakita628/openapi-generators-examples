import * as v from 'valibot'

export const NewPetSchema = v.object({ name: v.string(), tag: v.optional(v.string()) })

export type NewPetSchema = v.InferOutput<typeof NewPetSchema>

export const PetSchema = v.intersect([
  NewPetSchema,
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
  }),
])

export type PetSchema = v.InferOutput<typeof PetSchema>

export const ErrorSchema = v.object({
  code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.string(),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
