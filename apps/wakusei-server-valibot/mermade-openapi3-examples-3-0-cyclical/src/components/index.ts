import * as v from 'valibot'

export const TopSchema = v.partial(
  v.object({ cat: v.partial(v.object({ subcategories: v.array(v.unknown()) })) }),
)

export type TopSchema = v.InferOutput<typeof TopSchema>
