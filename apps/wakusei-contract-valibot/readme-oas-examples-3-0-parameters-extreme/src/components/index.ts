import * as v from 'valibot'

export const PetSchema = v.partial(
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
    status: v.pipe(
      v.picklist(['available', 'pending', 'sold']),
      v.description('An enum with available options'),
    ),
  }),
)

export type PetSchema = v.InferOutput<typeof PetSchema>
