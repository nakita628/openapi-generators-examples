import * as v from 'valibot'

export const RefSchema = v.pipe(v.number(), v.integer())

export type RefSchema = v.InferOutput<typeof RefSchema>

export const RefWithRefSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), text: v.string(), array: v.array(RefSchema) }),
)

export type RefWithRefSchema = v.InferOutput<typeof RefWithRefSchema>
