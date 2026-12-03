import * as v from 'valibot'

export const ResponseItemSchema = v.object({
  data: v.object({}),
  message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
  result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
})

export type ResponseItemSchema = v.InferOutput<typeof ResponseItemSchema>
