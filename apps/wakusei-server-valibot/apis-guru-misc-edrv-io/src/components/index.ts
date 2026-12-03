import * as v from 'valibot'

export const Schema1Schema = v.partial(
  v.object({
    location: v.string(),
    manufacturer: v.string(),
    model: v.string(),
    protocol: v.string(),
    public: v.boolean(),
  }),
)

export type Schema1Schema = v.InferOutput<typeof Schema1Schema>
