import * as v from 'valibot'

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const JsonObjectSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) => Object.values(input).every((value) => v.safeParse(v.any(), value).success)),
)

export type JsonObjectSchema = v.InferOutput<typeof JsonObjectSchema>
